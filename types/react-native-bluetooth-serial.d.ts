declare module 'react-native-bluetooth-serial' {
  export interface BluetoothDevice {
    id: string;
    name: string;
    address: string;
    rssi?: number;
  }

  export default class BluetoothSerial {
    static isEnabled(): Promise<boolean>;
    static enable(): Promise<void>;
    static list(): Promise<BluetoothDevice[]>;
    static connect(address: string): Promise<boolean>;
    static disconnect(): Promise<void>;
    static isConnected(): Promise<boolean>;
    static write(data: string): Promise<boolean>;
    static discoverUnpairedDevices(): Promise<void>;
    static cancelDiscovery(): Promise<void>;
    static on(event: string, callback: (data?: any) => void): void;
    static removeAllListeners(): void;
  }
}