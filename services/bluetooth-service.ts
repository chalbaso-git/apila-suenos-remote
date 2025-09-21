import { BluetoothDevice, useBluetoothStore } from '@/store/bluetooth-store';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
// Import real Bluetooth implementation for HC-06 device connection
import BluetoothSerial from './real-bluetooth-serial';

export interface BluetoothCommand {
  type: 'SUBIR_CAMA' | 'BAJAR_CAMA' | 'CUSTOM';
  command: string;
  description?: string;
}

// Comandos específicos para control de cama con motor HC-06
export const BED_COMMANDS: BluetoothCommand[] = [
  { type: 'SUBIR_CAMA', command: '1', description: 'Subir/Elevar Cama (Pin 7)' },
  { type: 'BAJAR_CAMA', command: '0', description: 'Bajar/Descender Cama (Pin 8)' },
];

class BluetoothService {
  private isInitialized = false;
  private connectionCheckInterval: any = null;

  async initialize(): Promise<boolean> {
    try {
      if (this.isInitialized) return true;

      console.log('Starting Bluetooth service initialization...');

      const store = this.getStoreOrFail();
      if (!store) return false;

      // Handle Android permissions
      const permissionsGranted = await this.handleAndroidPermissions();
      if (!permissionsGranted) {
        console.warn('[BluetoothService] Proceeding with limited permissions');
      }

      // Initialize Bluetooth state
      const bluetoothReady = await this.initializeBluetoothState(store);
      
      this.isInitialized = true;
      this.startConnectionMonitoring();
      return bluetoothReady;
    } catch (error) {
      console.error('Error initializing Bluetooth:', error);
      return false;
    }
  }

  private getStoreOrFail() {
    const store = useBluetoothStore.getState();
    if (!store) {
      console.error('Bluetooth store not available');
      return null;
    }
    return store;
  }

  private async handleAndroidPermissions(): Promise<boolean> {
    if (Platform.OS !== 'android') return true;

    console.log('Requesting Android Bluetooth permissions...');
    const granted = await this.requestBluetoothPermissions();
    console.log('[BluetoothService] Permission result:', granted);
    
    if (!granted) {
      Alert.alert(
        'Permisos requeridos',
        'La aplicación necesita permisos de Bluetooth para funcionar correctamente. Algunos permisos pueden haber sido denegados.'
      );
    } else {
      console.log('[BluetoothService] All Bluetooth permissions granted successfully');
    }
    
    return granted;
  }

  private async initializeBluetoothState(store: any): Promise<boolean> {
    const isEnabled = await this.verifyBluetoothStatus();
    store.setBluetoothEnabled(isEnabled);

    if (!isEnabled) {
      return await this.attemptBluetoothEnable(store);
    }

    return true;
  }

  private async verifyBluetoothStatus(): Promise<boolean> {
    try {
      console.log('[BluetoothService] Checking if Bluetooth is enabled...');
      const isEnabled = await BluetoothSerial.isEnabled();
      console.log('[BluetoothService] Bluetooth enabled status:', isEnabled);
      
      if (isEnabled) {
        await this.logPairedDevices();
      } else {
        console.warn('[BluetoothService] Bluetooth is disabled. User needs to enable it.');
      }
      
      return isEnabled;
    } catch (error) {
      console.error('[BluetoothService] Error checking Bluetooth status:', error);
      return false;
    }
  }

  private async logPairedDevices(): Promise<void> {
    try {
      console.log('[BluetoothService] Bluetooth is enabled, checking for paired devices...');
      const pairedDevices = await BluetoothSerial.list();
      console.log('[BluetoothService] Found', pairedDevices.length, 'paired devices:', pairedDevices.map(d => `${d.name} (${d.address})`));
      
      if (pairedDevices.length === 0) {
        console.warn('[BluetoothService] No paired devices found. User needs to pair HC-06 in Android settings first.');
      }
    } catch (deviceError) {
      console.error('[BluetoothService] Error getting paired devices:', deviceError);
    }
  }

  private async attemptBluetoothEnable(store: any): Promise<boolean> {
    try {
      console.log('Attempting to enable Bluetooth...');
      const enabled = await BluetoothSerial.enable();
      
      if (enabled) {
        store.setBluetoothEnabled(true);
        console.log('Bluetooth enabled successfully');
        return true;
      } else {
        console.log('User needs to manually enable Bluetooth');
        return false;
      }
    } catch (error) {
      console.error('Error enabling Bluetooth:', error);
      console.log('Continuing with manual Bluetooth activation');
      return false;
    }
  }

  private async requestBluetoothPermissions(): Promise<boolean> {
    if (Platform.OS !== 'android') return true;

    console.log('[BluetoothService] Requesting Android Bluetooth permissions...');
    console.log('[BluetoothService] Android API Level:', Platform.Version);

    try {
      // For Android 12+ (API 31+)
      if (Platform.Version >= 31) {
        console.log('[BluetoothService] Using Android 12+ permissions');
        const permissions = [
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ];

        const granted = await PermissionsAndroid.requestMultiple(permissions);
        console.log('[BluetoothService] Android 12+ permission results:', granted);
        
        const allGranted = Object.values(granted).every(
          (permission) => permission === PermissionsAndroid.RESULTS.GRANTED
        );
        
        if (!allGranted) {
          console.warn('[BluetoothService] Some Android 12+ permissions were denied');
          Object.entries(granted).forEach(([perm, result]) => {
            console.warn(`[BluetoothService] ${perm}: ${result}`);
          });
        }
        
        return allGranted;
      } else {
        console.log('[BluetoothService] Using legacy Android permissions');
        // For older Android versions
        const granted = await PermissionsAndroid.requestMultiple([
          'android.permission.BLUETOOTH' as any,
          'android.permission.BLUETOOTH_ADMIN' as any,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);

        console.log('[BluetoothService] Legacy permission results:', granted);
        
        const allGranted = Object.values(granted).every(
          (permission) => permission === PermissionsAndroid.RESULTS.GRANTED
        );
        
        if (!allGranted) {
          console.warn('[BluetoothService] Some legacy permissions were denied');
          Object.entries(granted).forEach(([perm, result]) => {
            console.warn(`[BluetoothService] ${perm}: ${result}`);
          });
        }
        
        return allGranted;
      }
    } catch (error) {
      console.error('[BluetoothService] Error requesting permissions:', error);
      return false;
    }
  }

  async scanForDevices(): Promise<void> {
    try {
      console.log('[BluetoothService] Starting device scan...');
      const store = useBluetoothStore.getState();
      
      // Always try to initialize if not done
      if (!this.isInitialized) {
        console.log('[BluetoothService] Service not initialized, initializing now...');
        const initResult = await this.initialize();
        console.log('[BluetoothService] Initialization result:', initResult);
      }

      // Check if Bluetooth is enabled before scanning
      console.log('[BluetoothService] Checking Bluetooth status before scan...');
      const isEnabled = await BluetoothSerial.isEnabled();
      console.log('[BluetoothService] Bluetooth enabled status:', isEnabled);
      
      if (!isEnabled) {
        console.log('[BluetoothService] Bluetooth is disabled, offering options to user');
        Alert.alert(
          'Bluetooth Deshabilitado',
          'El Bluetooth está deshabilitado. ¿Qué deseas hacer?',
          [
            { text: 'Cancelar', style: 'cancel' },
            { 
              text: 'Habilitar Bluetooth', 
              onPress: () => {
                console.log('[BluetoothService] User chose to enable Bluetooth');
                BluetoothSerial.enable().then(enableResult => {
                  console.log('[BluetoothService] Enable Bluetooth result:', enableResult);
                  if (enableResult) {
                    // Wait a moment for Bluetooth to be ready, then try scanning again
                    setTimeout(() => {
                      console.log('[BluetoothService] Retrying scan after enabling Bluetooth');
                      this.scanForDevices();
                    }, 2000);
                  } else {
                    Alert.alert(
                      'Error',
                      'No se pudo habilitar el Bluetooth. Por favor, habilítalo manualmente en Configuración.'
                    );
                  }
                }).catch(error => {
                  console.error('[BluetoothService] Error enabling Bluetooth:', error);
                  Alert.alert(
                    'Error',
                    'Ocurrió un error al intentar habilitar el Bluetooth. Por favor, habilítalo manualmente en Configuración.'
                  );
                });
              }
            },
            { 
              text: 'Reintentar', 
              onPress: () => { 
                console.log('[BluetoothService] User chose to retry scan');
                this.scanForDevices(); 
              } 
            }
          ]
        );
        return;
      }

      console.log('[BluetoothService] Starting device scan...');
      store.setScanning(true);
      store.clearAvailableDevices();

      // Get paired devices first
      console.log('[BluetoothService] Getting paired devices...');
      const pairedDevices = await BluetoothSerial.list();
      console.log('[BluetoothService] Found', pairedDevices.length, 'paired devices');
      
      if (pairedDevices.length === 0) {
        console.warn('[BluetoothService] No paired devices found!');
        console.warn('[BluetoothService] User needs to:');
        console.warn('[BluetoothService] 1. Go to Android Settings > Bluetooth');
        console.warn('[BluetoothService] 2. Pair with HC-06 device');
        console.warn('[BluetoothService] 3. Come back to this app');
      } else {
        pairedDevices.forEach((device, index) => {
          console.log(`[BluetoothService] Paired device ${index + 1}: ${device.name} (${device.address})`);
        });
      }
      pairedDevices.forEach((device: any) => {
        const bluetoothDevice: BluetoothDevice = {
          id: device.id,
          name: device.name || 'Unknown Device',
          address: device.address,
          paired: true,
          connected: false,
        };
        store.addAvailableDevice(bluetoothDevice);
      });
      
      // Show specific alert if no paired devices found
      if (pairedDevices.length === 0) {
        console.warn('[BluetoothService] Showing no paired devices alert to user');
        Alert.alert(
          'No hay dispositivos emparejados',
          'No se encontraron dispositivos Bluetooth emparejados.\n\nPara usar ApilaSueños:\n1. Ve a Configuración de Android\n2. Busca "Bluetooth"\n3. Empareja tu dispositivo HC-06\n4. Vuelve a esta app',
          [{ text: 'Entendido' }]
        );
      }

      // Start discovery for unpaired devices
      BluetoothSerial.on('bluetoothEnabled', () => {
        store.setBluetoothEnabled(true);
      });

      BluetoothSerial.on('bluetoothDisabled', () => {
        store.setBluetoothEnabled(false);
      });

      BluetoothSerial.on('deviceFound', (device: any) => {
        const bluetoothDevice: BluetoothDevice = {
          id: device.id,
          name: device.name || 'Unknown Device',
          address: device.address,
          paired: false,
          connected: false,
          rssi: device.rssi,
        };
        store.addAvailableDevice(bluetoothDevice);
      });

      BluetoothSerial.on('deviceDiscoveryFinished', () => {
        store.setScanning(false);
      });

      await BluetoothSerial.discoverUnpairedDevices();

      // Stop scanning after 30 seconds
      setTimeout(() => {
        if (store.isScanning) {
          this.stopScanning();
        }
      }, 30000);

    } catch (error) {
      console.error('[BluetoothService] Error during device scan:', error);
      const store = useBluetoothStore.getState();
      store.setScanning(false);
      
      Alert.alert(
        'Error de escaneo',
        'Ocurrió un error al buscar dispositivos Bluetooth. Verifica que los permisos estén concedidos y que Bluetooth esté habilitado.',
        [{ text: 'OK' }]
      );
    }
  }

  async stopScanning(): Promise<void> {
    try {
      await BluetoothSerial.cancelDiscovery();
      useBluetoothStore.getState().setScanning(false);
    } catch (error) {
      console.error('Error stopping scan:', error);
    }
  }

  async connectToDevice(device: BluetoothDevice): Promise<boolean> {
    try {
      const store = useBluetoothStore.getState();
      store.setConnecting(true);

      // Disconnect from current device if connected
      if (store.connectedDevice) {
        await this.disconnect();
      }

      const success = await BluetoothSerial.connect(device.address);
      
      if (success) {
        const connectedDevice = { ...device, connected: true, paired: true };
        store.setConnectedDevice(connectedDevice);
        
        // Always add to paired devices when successfully connected
        store.addPairedDevice(connectedDevice);

        console.log(`Connected to ${device.name}`);
        return true;
      } else {
        Alert.alert('Error', `No se pudo conectar a ${device.name}`);
        return false;
      }
    } catch (error) {
      console.error('Error connecting to device:', error);
      Alert.alert('Error', `Error al conectar: ${error}`);
      return false;
    } finally {
      useBluetoothStore.getState().setConnecting(false);
    }
  }

  async disconnect(): Promise<void> {
    try {
      await BluetoothSerial.disconnect();
      useBluetoothStore.getState().setConnectedDevice(null);
      console.log('Disconnected from device');
    } catch (error) {
      console.error('Error disconnecting:', error);
    }
  }

  async sendCommand(command: BluetoothCommand): Promise<boolean> {
    try {
      const store = useBluetoothStore.getState();
      
      if (!store.connectedDevice) {
        Alert.alert('Error', 'No hay dispositivos conectados');
        return false;
      }

      // Send command directly for HC-06 compatibility
      const commandToSend = command.command;
      console.log(`[BluetoothService] Sending HC-06 command: "${commandToSend}"`);
      
      const success = await BluetoothSerial.write(commandToSend);
      
      if (success) {
        console.log(`[BluetoothService] Successfully sent command: ${command.command} (${command.description})`);
        Alert.alert('✅ Comando Enviado', `${command.description}`);
        return true;
      } else {
        console.error(`[BluetoothService] Failed to send command: ${command.command}`);
        Alert.alert('Error', 'No se pudo enviar el comando');
        return false;
      }
    } catch (error) {
      console.error('Error sending command:', error);
      Alert.alert('Error', `Error enviando comando: ${error}`);
      return false;
    }
  }

  async sendCustomCommand(command: string): Promise<boolean> {
    // Para el control de cama, tratamos comandos personalizados como comandos de cama
    const bedCommand: BluetoothCommand = {
      type: command.toUpperCase().includes('UP') || command.toUpperCase().includes('SUBIR') ? 'SUBIR_CAMA' : 'BAJAR_CAMA',
      command: command,
      description: 'Comando Personalizado'
    };
    return this.sendCommand(bedCommand);
  }

  private startConnectionMonitoring(): void {
    this.connectionCheckInterval = setInterval(async () => {
      try {
        const isConnected = await BluetoothSerial.isConnected();
        const store = useBluetoothStore.getState();
        
        if (!isConnected && store.connectedDevice) {
          // Connection lost
          store.setConnectedDevice(null);
          console.log('Connection lost');
        }
      } catch (error) {
        console.warn('Connection monitoring error:', error);
      }
    }, 5000); // Check every 5 seconds
  }

  private stopConnectionMonitoring(): void {
    if (this.connectionCheckInterval) {
      clearInterval(this.connectionCheckInterval);
      this.connectionCheckInterval = null;
    }
  }

  // Comprehensive diagnostic method for mobile debugging
  async runDiagnostic(): Promise<string> {
    console.log('[BluetoothService] Starting comprehensive diagnostic...');
    
    let report = '🔍 DIAGNÓSTICO BLUETOOTH\n';
    report += '=' .repeat(30) + '\n\n';

    try {
      // Platform and service status
      report += `📱 Plataforma: ${Platform.OS} (v${Platform.Version})\n`;
      report += `🔧 Servicio inicializado: ${this.isInitialized ? '✅' : '❌'}\n\n`;

      // Permissions and Bluetooth status
      report += await this.checkPermissionsStatus();
      report += await this.checkBluetoothStatus();
      report += await this.checkPairedDevices();
      report += await this.checkConnectionStatus();
      
      // App state
      const store = useBluetoothStore.getState();
      report += `🏠 Estado App:\n`;
      report += `• Dispositivos disponibles: ${store.availableDevices.length}\n`;
      report += `• Escaneando: ${store.isScanning ? '✅' : '❌'}\n\n`;

      report += '=' .repeat(30) + '\n✅ DIAGNÓSTICO COMPLETADO';
      return report;

    } catch (error) {
      const errorReport = report + `\n❌ ERROR: ${error}`;
      console.error('[BluetoothService] Diagnostic failed:', error);
      return errorReport;
    }
  }

  private async checkPermissionsStatus(): Promise<string> {
    let section = '';
    if (Platform.OS === 'android') {
      section += `🔐 Permisos Android:\n`;
      try {
        const granted = await this.requestBluetoothPermissions();
        section += `• Permisos: ${granted ? '✅ Concedidos' : '❌ Denegados'}\n`;
      } catch (error) {
        console.error('[BluetoothService] Permission check error:', error);
        section += `• Permisos: ❌ Error verificando\n`;
      }
      section += '\n';
    }
    return section;
  }

  private async checkBluetoothStatus(): Promise<string> {
    let section = `📡 Estado Bluetooth:\n`;
    try {
      const isEnabled = await BluetoothSerial.isEnabled();
      section += `• Bluetooth: ${isEnabled ? '✅ Habilitado' : '❌ Deshabilitado'}\n`;
      if (!isEnabled) {
        section += `• SOLUCIÓN: Usar botón "Habilitar Bluetooth"\n`;
      }
    } catch (error) {
      console.error('[BluetoothService] Bluetooth status error:', error);
      section += `• Bluetooth: ❌ Error verificando\n`;
    }
    return section + '\n';
  }

  private async checkPairedDevices(): Promise<string> {
    let section = `👥 Dispositivos Emparejados:\n`;
    try {
      const devices = await BluetoothSerial.list();
      if (devices.length === 0) {
        section += `• Sin dispositivos emparejados\n`;
        section += `• SOLUCIÓN: Emparejar HC-06 en Configuración\n`;
      } else {
        devices.forEach((device, i) => {
          section += `• ${i + 1}. ${device.name} (${device.address})\n`;
        });
      }
    } catch (error) {
      console.error('[BluetoothService] Device list error:', error);
      section += `• Error obteniendo dispositivos\n`;
    }
    return section + '\n';
  }

  private async checkConnectionStatus(): Promise<string> {
    let section = `🔌 Conexión:\n`;
    const store = useBluetoothStore.getState();
    
    if (store.connectedDevice) {
      section += `• Conectado: ${store.connectedDevice.name}\n`;
      section += `• Dirección: ${store.connectedDevice.address}\n`;
      
      try {
        const isConnected = await BluetoothSerial.isConnected();
        section += `• Estado: ${isConnected ? '✅ Activa' : '❌ Inactiva'}\n`;
      } catch (error) {
        console.error('[BluetoothService] Connection check error:', error);
        section += `• Estado: ❌ Error verificando\n`;
      }
    } else {
      section += `• Sin conexión activa\n`;
      section += `• SOLUCIÓN: Ir a "Motor" para conectar\n`;
    }
    return section + '\n';
  }

  // Cleanup method
  cleanup(): void {
    this.stopConnectionMonitoring();
    BluetoothSerial.removeAllListeners();
  }

  // Auto-connect to last connected device
  async autoConnect(): Promise<boolean> {
    try {
      const store = useBluetoothStore.getState();
      
      if (!store.lastConnectedDevice) return false;
      
      const lastDevice = store.pairedDevices.find(
        device => device.id === store.lastConnectedDevice
      );
      
      if (lastDevice) {
        console.log(`Attempting to auto-connect to ${lastDevice.name}`);
        return await this.connectToDevice(lastDevice);
      }
      
      return false;
    } catch (error) {
      console.error('Error in auto-connect:', error);
      return false;
    }
  }
}

export const bluetoothService = new BluetoothService();