// Common interface for Bluetooth implementations
export interface BluetoothDevice {
  id: string;
  name: string;
  address: string;
  rssi?: number;
}

export interface BluetoothInterface {
  isEnabled(): Promise<boolean>;
  enable(): Promise<void>;
  list(): Promise<BluetoothDevice[]>;
  connect(address: string): Promise<boolean>;
  disconnect(): Promise<void>;
  isConnected(): Promise<boolean>;
  write(data: string): Promise<boolean>;
  discoverUnpairedDevices(): Promise<void>;
  cancelDiscovery(): Promise<void>;
  on(event: string, callback: (data?: any) => void): void;
  removeAllListeners(): void;
}

// Flag to determine which implementation to use
export const USE_MOCK_BLUETOOTH = true; // Set to false when using real Bluetooth