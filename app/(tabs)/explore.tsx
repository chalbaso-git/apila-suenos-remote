import React, { useEffect } from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';

import { BluetoothDeviceList } from '@/components/bluetooth-device-list';
import { ModernMockIndicator } from '@/components/modern-mock-indicator';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ScreenContainer } from '@/components/screen-container';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Shadows, Spacing } from '@/constants/design-system';
import { useTheme } from '@/contexts/theme-context';
import { bluetoothService } from '@/services/bluetooth-service';
import BluetoothSerial from '@/services/real-bluetooth-serial';
import { useBluetoothStore } from '@/store/bluetooth-store';
import { useBadgeStyles, useCardStyles, useTextStyles } from '@/styles/standard-styles';

export default function ExploreScreen() {
  const {
    isBluetoothEnabled,
    connectedDevice,
    availableDevices,
    isScanning,
  } = useBluetoothStore();

  // Use theme context
  const { colors } = useTheme();
  const cardStyles = useCardStyles();
  const badgeStyles = useBadgeStyles();
  const textStyles = useTextStyles();

  // Initialize Bluetooth service and monitor state
  useEffect(() => {
    const initializeBluetooth = async () => {
      try {
        await bluetoothService.initialize();
      } catch (error) {
        console.error('Error initializing Bluetooth service:', error);
      }
    };
    
    initializeBluetooth();

    // Check Bluetooth state periodically
    const checkBluetoothState = setInterval(async () => {
      try {
        const isEnabled = await BluetoothSerial.isEnabled();
        const store = useBluetoothStore.getState();
        if (store.isBluetoothEnabled !== isEnabled) {
          store.setBluetoothEnabled(isEnabled);
        }
      } catch (error) {
        console.error('Error checking Bluetooth state:', error);
      }
    }, 2000); // Check every 2 seconds

    return () => {
      clearInterval(checkBluetoothState);
    };
  }, []);

  const handleStartScan = async () => {
    try {
      await bluetoothService.scanForDevices();
    } catch (error) {
      console.error('Error starting scan:', error);
      Alert.alert('Error', 'No se pudo iniciar el escaneo de dispositivos');
    }
  };

  const handleStopScan = async () => {
    try {
      await bluetoothService.stopScanning();
    } catch (error) {
      console.error('Error stopping scan:', error);
    }
  };

  return (
    <ScreenContainer>
      <ParallaxScrollView
        headerBackgroundColor={{ light: colors.backgroundApp, dark: colors.backgroundApp }}
        headerImage={<></>}>

      <ThemedView 
        style={styles.mainContainer}
        lightColor={colors.backgroundApp} 
        darkColor={colors.backgroundApp}
      >

        <ThemedView style={styles.standardTitleContainer}>
          <ThemedText type="title">Conectar Dispositivo</ThemedText>
          <ThemedText style={textStyles.standardSubtitle}>
            Busca y conecta con tu dispositivo HC-06
          </ThemedText>
        </ThemedView>

        <ModernMockIndicator />

        {/* Estado del Bluetooth con controles integrados */}
        <View style={[cardStyles.baseCard, Shadows.md]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol 
              name={isBluetoothEnabled ? "wifi" : "wifi.slash"} 
              size={24} 
              color={isBluetoothEnabled ? colors.success : colors.error} 
            />
            <ThemedText style={textStyles.cardTitleCentered}>
              Estado del Bluetooth
            </ThemedText>
          </View>
          
          <View style={styles.bluetoothInfo}>
            <View style={[badgeStyles.statusBadgeContainer, { 
              backgroundColor: isBluetoothEnabled ? colors.success : colors.error,
              alignSelf: 'center'
            }]}>
              <ThemedText style={badgeStyles.statusBadgeText}>
                {isBluetoothEnabled ? 'Habilitado' : 'Deshabilitado'}
              </ThemedText>
            </View>
            
            {connectedDevice && (
              <View style={styles.connectedDeviceInfo}>
                <ThemedText style={[textStyles.infoValue, { color: colors.azulOscuro, textAlign: 'center', marginBottom: 4 }]}>
                  Conectado a: {connectedDevice.name}
                </ThemedText>
                <ThemedText style={[textStyles.infoValue, { opacity: 0.8, textAlign: 'center' }]}>
                  {connectedDevice.address}
                </ThemedText>
              </View>
            )}

            {/* Controles de Bluetooth integrados */}
            <View style={styles.scanControls}>
              {!isBluetoothEnabled ? (
                <TouchableOpacity 
                  style={[styles.scanButton, { backgroundColor: colors.error }]}
                  onPress={async () => {
                    try {
                      await bluetoothService.initialize();
                      Alert.alert('Bluetooth', 'Por favor, habilita Bluetooth en la configuración de tu dispositivo para continuar.');
                    } catch (error) {
                      console.error('Bluetooth initialization error:', error);
                      Alert.alert('Error', 'No se pudo acceder al Bluetooth. Verifica los permisos.');
                    }
                  }}
                >
                  <IconSymbol name="power" size={20} color={colors.blanco} />
                  <ThemedText style={[styles.scanButtonText, { color: colors.blanco }]}>
                    Abrir Configuración
                  </ThemedText>
                </TouchableOpacity>
              ) : (
                <>
                  {!isScanning ? (
                    <TouchableOpacity 
                      style={[styles.scanButton, { backgroundColor: colors.success }]}
                      onPress={handleStartScan}
                    >
                      <IconSymbol name="magnifyingglass" size={20} color={colors.blanco} />
                      <ThemedText style={[styles.scanButtonText, { color: colors.blanco }]}>
                        Buscar HC-06
                      </ThemedText>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity 
                      style={[styles.scanButton, { backgroundColor: colors.warning }]}
                      onPress={handleStopScan}
                    >
                      <IconSymbol name="stop.fill" size={20} color={colors.blanco} />
                      <ThemedText style={[styles.scanButtonText, { color: colors.blanco }]}>
                        Detener Búsqueda
                      </ThemedText>
                    </TouchableOpacity>
                  )}
                </>
              )}
              
              {!isBluetoothEnabled && (
                <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: 8, color: colors.error }]}>
                  Bluetooth deshabilitado. Toca el botón para abrir configuración.
                </ThemedText>
              )}
              
              {isBluetoothEnabled && !isScanning && availableDevices.length === 0 && (
                <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: 8, color: colors.success }]}>
                  Bluetooth habilitado. Toca "Buscar HC-06" para escanear.
                </ThemedText>
              )}

              {isScanning && (
                <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: 8 }]}>
                  Buscando dispositivos Bluetooth...
                </ThemedText>
              )}
            </View>
          </View>
        </View>

        {/* Lista de Dispositivos */}
        {isBluetoothEnabled && availableDevices.length > 0 && (
          <View style={[cardStyles.baseCard, Shadows.md]}>
            <View style={cardStyles.cardHeaderCentered}>
              <IconSymbol 
                name="list.bullet" 
                size={24} 
                color={colors.azulOscuro} 
              />
              <ThemedText style={textStyles.cardTitleCentered}>
                Dispositivos Encontrados ({availableDevices.length})
              </ThemedText>
            </View>
            
            <BluetoothDeviceList showPairedOnly={false} />
          </View>
        )}

        {/* Mensaje si no hay dispositivos o Bluetooth deshabilitado */}
        {(!isBluetoothEnabled || (isBluetoothEnabled && !isScanning && availableDevices.length === 0)) && (
          <View style={[cardStyles.baseCard, Shadows.md]}>
            <View style={styles.noDevicesContainer}>
              <IconSymbol 
                name={!isBluetoothEnabled ? "wifi.slash" : "exclamationmark.circle"} 
                size={32} 
                color={!isBluetoothEnabled ? colors.error : colors.grisDeshabilitado} 
              />
              <ThemedText style={[textStyles.cardTitleCentered, { marginTop: 8 }]}>
                {!isBluetoothEnabled 
                  ? "Bluetooth Deshabilitado" 
                  : "No se encontraron dispositivos"}
              </ThemedText>
              <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: 4 }]}>
                {!isBluetoothEnabled
                  ? "Habilita Bluetooth para buscar dispositivos HC-06"
                  : "Toca \"Buscar HC-06\" para escanear dispositivos Bluetooth"}
              </ThemedText>
            </View>
          </View>
        )}

      </ThemedView>
    </ParallaxScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'column',
    gap: Spacing.sm,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
    position: 'relative',
  },
  standardTitleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    zIndex: 1,
  },
  bluetoothInfo: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  connectedDeviceInfo: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  scanControls: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 150,
  },
  scanButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  noDevicesContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 8,
  },
});
