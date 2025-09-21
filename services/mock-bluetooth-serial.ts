// Mock implementation of Bluetooth Serial for Expo development
export interface MockBluetoothDevice {
  id: string;
  name: string;
  address: string;
  rssi?: number;
}

class MockBluetoothSerial {
  private static enabled = true;
  private static listeners: { [key: string]: ((data?: any) => void)[] } = {};
  private static readonly mockDevices: MockBluetoothDevice[] = [
    { id: 'hc06', name: 'HC-06', address: '98:D3:32:31:59:2F', rssi: -35 },        // Arduino HC-06 para cama
    { id: 'arduino1', name: 'Arduino-Cama-01', address: '98:D3:32:31:59:30', rssi: -40 }, // Arduino cama 1
    { id: 'arduino2', name: 'HC-06-Cama-02', address: '98:D3:32:31:59:31', rssi: -50 }, // Arduino cama 2
    { id: 'arduino3', name: 'ApilaSueños-03', address: '98:D3:32:31:59:32', rssi: -45 }, // Arduino cama 3
  ];
  private static connectedDevice: MockBluetoothDevice | null = null;

  static isEnabled(): Promise<boolean> {
    return Promise.resolve(this.enabled);
  }

  static enable(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => this.handleEnable(resolve), 500);
    });
  }

  private static handleEnable(resolve: () => void): void {
    this.enabled = true;
    this.emit('bluetoothEnabled');
    resolve();
  }

  static list(): Promise<MockBluetoothDevice[]> {
    return Promise.resolve(this.mockDevices);
  }

  static connect(address: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => this.handleConnect(address, resolve), 1000);
    });
  }

  private static handleConnect(address: string, resolve: (value: boolean) => void): void {
    const device = this.mockDevices.find(d => d.address === address);
    if (device) {
      this.connectedDevice = device;
      console.log(`[Mock] Connected to ${device.name}`);
      resolve(true);
    } else {
      resolve(false);
    }
  }

  static disconnect(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => this.handleDisconnect(resolve), 500);
    });
  }

  private static handleDisconnect(resolve: () => void): void {
    if (this.connectedDevice) {
      console.log(`[Mock] Disconnected from ${this.connectedDevice.name}`);
      this.connectedDevice = null;
    }
    resolve();
  }

  static isConnected(): Promise<boolean> {
    return Promise.resolve(this.connectedDevice !== null);
  }

  static write(data: string): Promise<boolean> {
    return new Promise((resolve) => {
      this.handleWrite(data, resolve);
    });
  }

  private static handleWrite(data: string, resolve: (value: boolean) => void): void {
    if (!this.connectedDevice) {
      console.log('[Mock] No device connected');
      resolve(false);
      return;
    }

    const command = data.trim();
    console.log(`[Mock] Sent command: ${command} to ${this.connectedDevice.name}`);
    
    this.simulateArduinoResponse(command);
    resolve(true);
  }

  private static simulateArduinoResponse(command: string): void {
    if (!this.connectedDevice) return;
    
    const isArduinoDevice = this.connectedDevice.name.includes('HC-06') || 
                           this.connectedDevice.name.includes('Arduino');
    
    if (isArduinoDevice) {
      setTimeout(() => this.logArduinoResponse(command), 100);
    }
  }

  private static logArduinoResponse(command: string): void {
    switch (command) {
      case 'U':
        console.log('[Mock Arduino] Response: UP_OK');
        break;
      case 'D':
        console.log('[Mock Arduino] Response: DOWN_OK');
        break;
      case 'S':
        console.log('[Mock Arduino] Response: STOP_OK');
        break;
      default:
        console.log('[Mock Arduino] Response: ERROR');
        break;
    }
  }

  static discoverUnpairedDevices(): Promise<void> {
    return new Promise((resolve) => {
      console.log('[Mock] Starting device discovery...');
      
      setTimeout(() => this.simulateDeviceDiscovery(), 100);
      setTimeout(() => this.finishDiscovery(resolve), 3000);
    });
  }

  private static simulateDeviceDiscovery(): void {
    this.mockDevices.forEach((device, index) => {
      setTimeout(() => this.emit('deviceFound', device), index * 500);
    });
  }

  private static finishDiscovery(resolve: () => void): void {
    console.log('[Mock] Device discovery finished');
    this.emit('deviceDiscoveryFinished');
    resolve();
  }

  static cancelDiscovery(): Promise<void> {
    console.log('[Mock] Discovery cancelled');
    this.emit('deviceDiscoveryFinished');
    return Promise.resolve();
  }

  static on(event: string, callback: (data?: any) => void): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  static removeAllListeners(): void {
    this.listeners = {};
  }

  private static emit(event: string, data?: any): void {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data));
    }
  }
}

export default MockBluetoothSerial;