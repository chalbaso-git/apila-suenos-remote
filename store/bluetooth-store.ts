import BluetoothSerial from '@/services/real-bluetooth-serial';
import { create } from 'zustand';

export interface BluetoothDevice {
  id: string;
  name: string;
  address: string;
  paired: boolean;
  connected: boolean;
  rssi?: number;
}

export interface BluetoothState {
  // Bluetooth status
  isBluetoothEnabled: boolean;
  isScanning: boolean;
  isConnecting: boolean;
  
  // Devices
  availableDevices: BluetoothDevice[];
  pairedDevices: BluetoothDevice[];
  connectedDevice: BluetoothDevice | null;
  
  // Connection history
  lastConnectedDevice: string | null;
  
  // HC-06 + Arduino + L293D Motor Control
  motorStatus: 'idle' | 'raising' | 'lowering';
  lastCommand: string | null;
  
  // Actions
  setBluetoothEnabled: (enabled: boolean) => void;
  setScanning: (scanning: boolean) => void;
  setConnecting: (connecting: boolean) => void;
  
  // Device management
  addAvailableDevice: (device: BluetoothDevice) => void;
  removeAvailableDevice: (deviceId: string) => void;
  clearAvailableDevices: () => void;
  
  addPairedDevice: (device: BluetoothDevice) => void;
  removePairedDevice: (deviceId: string) => void;
  
  setConnectedDevice: (device: BluetoothDevice | null) => void;
  
  // HC-06 Bluetooth Communication to Arduino + L293D
  sendArduinoCommand: (command: '1' | '0' | 'S') => Promise<boolean>;
  raiseBed: () => Promise<boolean>;
  lowerBed: () => Promise<boolean>;
  stopMotor: () => Promise<boolean>;
  
  // Persistence
  setLastConnectedDevice: (deviceId: string | null) => void;
}

export const useBluetoothStore = create<BluetoothState>()((set, get) => ({
  // Initial state - ready for real device discovery
  isBluetoothEnabled: false,
  isScanning: false,
  isConnecting: false,
  
  // Empty lists - will be populated with real devices
  availableDevices: [],
  pairedDevices: [],
  connectedDevice: null,
  lastConnectedDevice: null,
  
  // HC-06 + L293D Motor Control Initial State
  motorStatus: 'idle',
  lastCommand: null,
  
  // Actions
  setBluetoothEnabled: (enabled) => set({ isBluetoothEnabled: enabled }),
  setScanning: (scanning) => set({ isScanning: scanning }),
  setConnecting: (connecting) => set({ isConnecting: connecting }),
  
  // Device management
  addAvailableDevice: (device) => set((state) => {
    const exists = state.availableDevices.find(d => d.id === device.id);
    if (exists) {
      return {
        availableDevices: state.availableDevices.map(d => 
          d.id === device.id ? { ...d, ...device } : d
        )
      };
    }
    return {
      availableDevices: [...state.availableDevices, device]
    };
  }),
  
  removeAvailableDevice: (deviceId) => set((state) => ({
    availableDevices: state.availableDevices.filter(d => d.id !== deviceId)
  })),
  
  clearAvailableDevices: () => set({ availableDevices: [] }),
  
  addPairedDevice: (device) => set((state) => {
    const exists = state.pairedDevices.find(d => d.id === device.id);
    if (exists) {
      // Update existing paired device
      return {
        pairedDevices: state.pairedDevices.map(d => 
          d.id === device.id ? { ...d, ...device, paired: true } : d
        )
      };
    }
    // Add new paired device
    return { pairedDevices: [...state.pairedDevices, { ...device, paired: true }] };
  }),
  
  removePairedDevice: (deviceId) => set((state) => ({
    pairedDevices: state.pairedDevices.filter(d => d.id !== deviceId)
  })),
  
  setConnectedDevice: (device) => {
    set({ connectedDevice: device });
    if (device) {
      get().setLastConnectedDevice(device.id);
    }
  },
  
  setLastConnectedDevice: (deviceId) => {
    set({ lastConnectedDevice: deviceId });
  },

  // HC-06 Bluetooth Communication Functions
  sendArduinoCommand: async (command: '1' | '0' | 'S') => {
    const { connectedDevice } = get();
    if (!connectedDevice) {
      console.error('No device connected');
      return false;
    }

    try {
      // Real Bluetooth communication with HC-06
      console.log(`🔗 Sending command '${command}' to ${connectedDevice.name} via HC-06`);
      
      // Send actual command to HC-06 device with newline terminator
      const commandWithNewline = command + '\n';
      const success = await BluetoothSerial.write(commandWithNewline);
      
      if (success) {
        let newMotorStatus: 'idle' | 'raising' | 'lowering' = 'idle';
        if (command === '1') {
          newMotorStatus = 'raising';
        } else if (command === '0') {
          newMotorStatus = 'lowering';
        }
        
        set({ 
          lastCommand: command,
          motorStatus: newMotorStatus
        });
        
        // Reset motor status to idle after 2 seconds (time for motor to execute command)
        setTimeout(() => {
          set({ motorStatus: 'idle' });
        }, 2000);
        
        console.log(`✅ HC-06 command '${command}' sent successfully to Arduino + L293D`);
        
        let expectedResponse = 'STOP_OK';
        if (command === '1') {
          expectedResponse = 'UP_OK';
        } else if (command === '0') {
          expectedResponse = 'DOWN_OK';
        }
        console.log(`📡 Expected Arduino response: ${expectedResponse}`);
        return true;
      } else {
        console.error(`❌ Failed to send command '${command}' to HC-06`);
        return false;
      }
    } catch (error) {
      console.error('Error sending command to HC-06:', error);
      return false;
    }
  },

  raiseBed: async () => {
    console.log('🔼 Raising bed - sending \'1\' command via HC-06 to Arduino + L293D');
    console.log('📌 Arduino will activate Pin 7 (IN1) - Motor forward');
    return get().sendArduinoCommand('1');
  },

  lowerBed: async () => {
    console.log('🔽 Lowering bed - sending \'0\' command to Arduino');
    console.log('📌 Arduino will activate Pin 8 (IN2) - Motor reverse');
    return get().sendArduinoCommand('0');
  },

  stopMotor: async () => {
    console.log('⏹️ Stopping motor - sending \'S\' command to Arduino');
    console.log('📌 Arduino will deactivate all motor pins');
    return get().sendArduinoCommand('S');
  },
}));