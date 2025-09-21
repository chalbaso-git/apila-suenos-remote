import { Platform } from 'react-native';
import RNBluetoothClassic from 'react-native-bluetooth-classic';

export interface BluetoothDevice {
  id: string;
  name: string;
  address: string;
  paired?: boolean;
  connected?: boolean;
  rssi?: number;
}

/**
 * Real Bluetooth implementation using react-native-bluetooth-classic
 * for connecting to actual HC-06 devices
 */
class RealBluetoothSerial {
  private eventListeners: { [event: string]: Array<(data?: any) => void> } = {};
  private connectedDevice: any = null;

  private isWebPlatform(): boolean {
    return Platform.OS === 'web';
  }

  private isBluetoothAvailable(): boolean {
    return !this.isWebPlatform() && RNBluetoothClassic != null;
  }

  async isEnabled(): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform detected - Bluetooth not available');
      return false;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.log('[Real] Bluetooth module not available - react-native-bluetooth-classic is null');
        return false;
      }

      // Try multiple methods to check Bluetooth status
      console.log('[Real] Checking Bluetooth status...');
      
      // First try: Check if Bluetooth is enabled
      let enabled = false;
      try {
        enabled = await RNBluetoothClassic.isBluetoothEnabled();
        console.log('[Real] isBluetoothEnabled() result:', enabled);
      } catch (enabledError) {
        console.warn('[Real] isBluetoothEnabled() failed:', enabledError);
        // If the method fails, try to check if we can access Bluetooth adapter
        try {
          await RNBluetoothClassic.getBondedDevices();
          enabled = true; // If we can get devices, Bluetooth is likely enabled
          console.log('[Real] Bluetooth status inferred from getBondedDevices - enabled:', enabled);
        } catch (devicesError) {
          console.warn('[Real] getBondedDevices() also failed:', devicesError);
          enabled = false;
        }
      }
      
      return enabled;
    } catch (error) {
      console.error('[Real] Error checking Bluetooth status:', error);
      const errorMsg = error instanceof Error ? error.message : String(error);
      const errorName = error instanceof Error ? error.name : 'Unknown';
      const errorStack = error instanceof Error ? error.stack : 'No stack trace';
      console.error('[Real] Error details:', {
        message: errorMsg,
        name: errorName,
        stack: errorStack
      });
      return false;
    }
  }

  async enable(): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot enable Bluetooth');
      return false;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.log('[Real] Bluetooth module not available');
        return false;
      }

      console.log('[Real] Attempting to enable Bluetooth...');
      
      // First check if it's already enabled
      const alreadyEnabled = await this.isEnabled();
      if (alreadyEnabled) {
        console.log('[Real] Bluetooth is already enabled');
        return true;
      }
      
      console.log('[Real] Requesting Bluetooth to be enabled...');
      try {
        const result = await RNBluetoothClassic.requestBluetoothEnabled();
        console.log('[Real] Bluetooth enable request result:', result);
        
        // Double-check the status after enable request
        if (result) {
          await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
          const finalStatus = await this.isEnabled();
          console.log('[Real] Final Bluetooth status after enable:', finalStatus);
          return finalStatus;
        }
        
        return result;
      } catch (enableError) {
        console.error('[Real] requestBluetoothEnabled failed:', enableError);
        // Some devices might have Bluetooth enabled but the request fails
        // Let's check the status again
        const statusAfterError = await this.isEnabled();
        console.log('[Real] Bluetooth status after enable error:', statusAfterError);
        return statusAfterError;
      }
    } catch (error) {
      console.error('[Real] Error in enable method:', error);
      const errorMsg = error instanceof Error ? error.message : String(error);
      const errorName = error instanceof Error ? error.name : 'Unknown';
      const errorStack = error instanceof Error ? error.stack : 'No stack trace';
      console.error('[Real] Error details:', {
        message: errorMsg,
        name: errorName,
        stack: errorStack
      });
      return false;
    }
  }

  async list(): Promise<BluetoothDevice[]> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - No paired devices available');
      return [];
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.log('[Real] Bluetooth module not available');
        return [];
      }

      const devices = await RNBluetoothClassic.getBondedDevices();
      return devices.map(device => ({
        id: device.id,
        name: device.name || 'Unknown Device',
        address: device.address,
        paired: true,
        connected: false
      }));
    } catch (error) {
      console.error('Error listing paired devices:', error);
      return [];
    }
  }

  async discoverUnpairedDevices(): Promise<void> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot discover unpaired devices');
      this.emit('deviceDiscoveryFinished');
      return;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.log('[Real] Bluetooth module not available');
        this.emit('deviceDiscoveryFinished');
        return;
      }

      // Start device discovery
      await RNBluetoothClassic.startDiscovery();
      
      // Listen for discovered devices
      RNBluetoothClassic.onDeviceDiscovered((device: any) => {
        this.emit('deviceFound', {
          id: device.id,
          name: device.name || 'Unknown Device',
          address: device.address,
          paired: false,
          connected: false,
          rssi: device.rssi || -50
        });
      });

      // Stop discovery after 30 seconds
      setTimeout(async () => {
        try {
          await this.cancelDiscovery();
          this.emit('deviceDiscoveryFinished');
        } catch (error) {
          console.error('Error stopping discovery:', error);
        }
      }, 30000);

    } catch (error) {
      console.error('Error discovering devices:', error);
      this.emit('deviceDiscoveryFinished');
    }
  }

  async cancelDiscovery(): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot cancel discovery');
      return true;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.log('[Real] Bluetooth module not available');
        return true;
      }

      return await RNBluetoothClassic.cancelDiscovery();
    } catch (error) {
      console.error('Error canceling discovery:', error);
      return false;
    }
  }

  async connect(address: string): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot connect to Bluetooth device');
      this.notifyConnectionChange(false);
      return false;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.log('[Real] Bluetooth module not available');
        this.notifyConnectionChange(false);
        return false;
      }

      const device = await RNBluetoothClassic.connectToDevice(address);
      
      if (device && await device.isConnected()) {
        this.connectedDevice = device;
        console.log(`[Real] Connected to device: ${device.name || address}`);
        this.notifyConnectionChange(true);
        return true;
      }
      
      this.notifyConnectionChange(false);
      return false;
    } catch (error) {
      console.error(`Error connecting to device ${address}:`, error);
      this.notifyConnectionChange(false);
      return false;
    }
  }

  async disconnect(): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot disconnect from Bluetooth device');
      this.notifyConnectionChange(false);
      return true;
    }

    try {
      if (this.connectedDevice) {
        await this.connectedDevice.disconnect();
        console.log(`[Real] Disconnected from device: ${this.connectedDevice.name}`);
        this.connectedDevice = null;
        this.notifyConnectionChange(false);
        return true;
      }
      
      return true;
    } catch (error) {
      console.error('Error disconnecting:', error);
      this.notifyConnectionChange(false);
      return false;
    }
  }

  async write(data: string): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot write to Bluetooth device');
      console.log(`[Real] Would send command: ${data.trim()} to HC-06`);
      return false;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        console.warn('[Real] Bluetooth module not available');
        return false;
      }

      if (!this.connectedDevice) {
        console.warn('[Real] No connected device to write to');
        return false;
      }

      // Check if still connected
      const isConnected = await this.connectedDevice.isConnected();
      if (!isConnected) {
        console.warn('[Real] Device is no longer connected');
        this.connectedDevice = null;
        this.notifyConnectionChange(false);
        return false;
      }

      await this.connectedDevice.write(data);
      
      console.log(`[Real] Sent command: ${data.trim()} to ${this.connectedDevice.name || 'HC-06'}`);
      return true;
    } catch (error) {
      console.error('[Real] Error writing to device:', error);
      return false;
    }
  }

  async isConnected(): Promise<boolean> {
    if (this.isWebPlatform()) {
      console.log('[Real] Web platform - Cannot check Bluetooth connection');
      return false;
    }

    try {
      if (!this.isBluetoothAvailable()) {
        return false;
      }

      if (!this.connectedDevice) {
        return false;
      }
      
      return await this.connectedDevice.isConnected();
    } catch (error) {
      console.error('Error checking connection status:', error);
      return false;
    }
  }

  // Event handling methods
  on(event: string, callback: (data?: any) => void): void {
    if (!this.eventListeners[event]) {
      this.eventListeners[event] = [];
    }
    this.eventListeners[event].push(callback);
  }

  removeAllListeners(): void {
    this.eventListeners = {};
  }

  private emit(event: string, data?: any): void {
    if (this.eventListeners[event]) {
      this.eventListeners[event].forEach(callback => callback(data));
    }
  }

  private notifyConnectionChange(connected: boolean): void {
    console.log(`[Real] Connection status changed: ${connected ? 'Connected' : 'Disconnected'}`);
    this.emit('connectionChanged', connected);
  }
}

const BluetoothSerial = new RealBluetoothSerial();
export default BluetoothSerial;