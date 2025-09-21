import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { bluetoothService } from '@/services/bluetooth-service';
import { BluetoothDevice, useBluetoothStore } from '@/store/bluetooth-store';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';

interface DeviceListItemProps {
  readonly device: BluetoothDevice;
  readonly onConnect: (device: BluetoothDevice) => void;
  readonly onUnpair?: (device: BluetoothDevice) => void;
}

function DeviceListItem({ device, onConnect, onUnpair }: DeviceListItemProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const { isConnecting, connectedDevice } = useBluetoothStore();

  const isConnected = connectedDevice?.id === device.id;
  const isCurrentlyConnecting = isConnecting && !isConnected;

  const handleConnect = () => {
    if (!isConnected && !isCurrentlyConnecting) {
      onConnect(device);
    }
  };

  const handleUnpair = () => {
    if (device.paired && onUnpair) {
      Alert.alert(
        'Desemparejar Dispositivo',
        `¿Estás seguro de que deseas desemparejar "${device.name}"?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Desemparejar', style: 'destructive', onPress: () => onUnpair(device) }
        ]
      );
    }
  };

  const getStatusIcon = () => {
    if (isConnected) return 'checkmark.circle.fill';
    if (device.paired) return 'link';
    return 'wifi'; // Cambiado de 'bluetooth' a 'wifi' que es compatible
  };

  const getStatusColor = () => {
    if (isConnected) return colors.tabIconSelected;
    if (device.paired) return colors.tint;
    return colors.tabIconDefault;
  };

  const getStatusText = () => {
    if (isConnected) return 'Conectado';
    if (device.paired) return 'Emparejado';
    return 'Disponible';
  };

  const getRSSIColor = () => {
    if (!device.rssi) return colors.tabIconDefault;
    if (device.rssi > -50) return '#4ADE80'; // Verde - señal excelente
    if (device.rssi > -70) return '#FBBF24'; // Amarillo - señal buena
    return '#F87171'; // Rojo - señal débil
  };

  return (
    <TouchableOpacity 
      onPress={handleConnect}
      disabled={isConnected || isCurrentlyConnecting}
      style={[
        styles.deviceItem,
        { backgroundColor: colors.background }
      ]}
    >
      <ThemedView style={styles.deviceInfo}>
        <ThemedView style={styles.deviceHeader}>
          <ThemedText style={[styles.deviceName, { color: colors.text }]}>
            {device.name}
          </ThemedText>
          <ThemedView style={styles.statusContainer}>
            {device.rssi && (
              <ThemedText style={[styles.rssi, { color: getRSSIColor() }]}>
                {device.rssi}dBm
              </ThemedText>
            )}
            <IconSymbol 
              name={getStatusIcon()} 
              size={20} 
              color={getStatusColor()} 
            />
          </ThemedView>
        </ThemedView>
        
        <ThemedText style={[styles.deviceAddress, { color: colors.tabIconDefault }]}>
          {device.address}
        </ThemedText>
        
        <ThemedView style={styles.deviceActions}>
          <ThemedText style={[styles.statusText, { color: getStatusColor() }]}>
            {getStatusText()}
          </ThemedText>
          
          {device.paired && onUnpair && (
            <TouchableOpacity onPress={handleUnpair} style={styles.unpairButton}>
              <IconSymbol name="trash" size={16} color={colors.tabIconDefault} />
            </TouchableOpacity>
          )}
        </ThemedView>
      </ThemedView>
    </TouchableOpacity>
  );
}

interface BluetoothDeviceListProps {
  readonly showPairedOnly?: boolean;
}

export function BluetoothDeviceList({ showPairedOnly = false }: BluetoothDeviceListProps) {
  const { 
    availableDevices, 
    pairedDevices, 
    isScanning,
    removePairedDevice 
  } = useBluetoothStore();
  
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const devices = showPairedOnly ? pairedDevices : availableDevices;

  const handleConnect = async (device: BluetoothDevice) => {
    await bluetoothService.connectToDevice(device);
  };

  const handleUnpair = (device: BluetoothDevice) => {
    removePairedDevice(device.id);
  };

  const getEmptyText = () => {
    if (showPairedOnly) {
      return 'No hay dispositivos emparejados';
    }
    return isScanning ? 'Escaneando dispositivos...' : 'No se encontraron dispositivos';
  };

  const renderEmptyComponent = () => (
    <ThemedView style={styles.emptyContainer}>
      <IconSymbol 
        name="wifi.slash" 
        size={48} 
        color={colors.tabIconDefault} 
      />
      <ThemedText style={[styles.emptyText, { color: colors.text }]}>
        {getEmptyText()}
      </ThemedText>
      {!showPairedOnly && !isScanning && (
        <ThemedText style={[styles.emptySubtext, { color: colors.tabIconDefault }]}>
          Toca el botón de escanear para buscar dispositivos
        </ThemedText>
      )}
    </ThemedView>
  );

  return (
    <ThemedView style={devices.length === 0 ? styles.emptyList : styles.listContent}>
      {devices.length === 0 ? (
        renderEmptyComponent()
      ) : (
        <View>
          {devices.map((device) => (
            <DeviceListItem
              key={device.id}
              device={device}
              onConnect={handleConnect}
              onUnpair={showPairedOnly ? handleUnpair : undefined}
            />
          ))}
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
  },
  emptyList: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    minHeight: 200,
  },
  deviceItem: {
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  deviceInfo: {
    padding: 16,
    backgroundColor: 'transparent',
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'transparent',
  },
  deviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'transparent',
  },
  rssi: {
    fontSize: 12,
    fontWeight: '500',
  },
  deviceAddress: {
    fontSize: 12,
    marginBottom: 8,
    fontFamily: 'monospace',
  },
  deviceActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  unpairButton: {
    padding: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
});