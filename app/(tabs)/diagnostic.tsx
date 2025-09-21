import React, { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { ModernMockIndicator } from '@/components/modern-mock-indicator';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ScreenContainer } from '@/components/screen-container';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Shadows, Spacing } from '@/constants/design-system';
import { useTheme } from '@/contexts/theme-context';
import { bluetoothService } from '@/services/bluetooth-service';
import { useBluetoothStore } from '@/store/bluetooth-store';
import { useBadgeStyles, useButtonStyles, useCardStyles, useTextStyles } from '@/styles/standard-styles';

interface DiagnosticInfo {
  timestamp: string;
  bluetoothEnabled: boolean;
  connectedDevice: string | null;
  pairedDevicesCount: number;
  appVersion: string;
  platform: string;
  lastConnection: string;
}

export default function DiagnosticScreen() {
  const { connectedDevice, pairedDevices, isBluetoothEnabled } = useBluetoothStore();
  const [diagnosticInfo, setDiagnosticInfo] = useState<DiagnosticInfo | null>(null);
  const [isRunningTest, setIsRunningTest] = useState(false);

  // Use theme context
  const { colors } = useTheme();
  const cardStyles = useCardStyles();
  const badgeStyles = useBadgeStyles();
  const buttonStyles = useButtonStyles();
  const textStyles = useTextStyles();

  useEffect(() => {
    loadDiagnosticInfo();
  }, [connectedDevice, pairedDevices, isBluetoothEnabled]);

  const loadDiagnosticInfo = () => {
    const info: DiagnosticInfo = {
      timestamp: new Date().toLocaleString('es-ES'),
      bluetoothEnabled: isBluetoothEnabled,
      connectedDevice: connectedDevice?.name || null,
      pairedDevicesCount: pairedDevices.length,
      appVersion: '1.0.0',
      platform: 'Android',
      lastConnection: connectedDevice ? 'Activa' : 'Ninguna'
    };
    setDiagnosticInfo(info);
  };

  const runConnectionTest = async () => {
    setIsRunningTest(true);
    try {
      const result = await bluetoothService.runDiagnostic();
      Alert.alert('Resultado del Test', result);
    } catch {
      Alert.alert('Error', 'No se pudo completar el test de conexión');
    } finally {
      setIsRunningTest(false);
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
        
        <ThemedView style={styles.standardTitleContainer} lightColor="transparent" darkColor="transparent">
          <ThemedText type="title">Diagnóstico del Sistema</ThemedText>
          <ThemedText style={textStyles.standardSubtitle}>
            Revisa el estado de tu conexión y dispositivos
          </ThemedText>
        </ThemedView>

        <ModernMockIndicator />

        {/* Estado de Conexión */}
        <View style={[cardStyles.baseCard, Shadows.md]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol 
              name={connectedDevice ? "wifi" : "wifi.slash"} 
              size={24} 
              color={connectedDevice ? colors.success : colors.error} 
            />
            <ThemedText style={textStyles.cardTitleCentered}>
              Estado de Conexión
            </ThemedText>
          </View>
          
          <View style={styles.connectionInfo}>
            {connectedDevice ? (
              <View style={styles.connectedInfo}>
                <View style={[badgeStyles.statusBadgeContainer, { backgroundColor: colors.azulClaro, alignSelf: 'center' }]}>
                  <ThemedText style={badgeStyles.statusBadgeText}>Conectado</ThemedText>
                </View>
                <ThemedText style={[textStyles.infoValue, { color: colors.azulOscuro, textAlign: 'center', fontWeight: '600' }]}>
                  {connectedDevice.name}
                </ThemedText>
                <ThemedText style={[textStyles.infoValue, { textAlign: 'center', opacity: 0.8 }]}>
                  {connectedDevice.address}
                </ThemedText>
              </View>
            ) : (
              <View style={styles.disconnectedInfo}>
                <View style={[badgeStyles.statusBadgeContainer, { backgroundColor: colors.error, alignSelf: 'center' }]}>
                  <ThemedText style={badgeStyles.statusBadgeText}>Desconectado</ThemedText>
                </View>
                <ThemedText style={[textStyles.infoValue, { textAlign: 'center' }]}>
                  No hay dispositivos conectados
                </ThemedText>
              </View>
            )}
          </View>
        </View>

        {/* Información del Sistema */}
        {diagnosticInfo && (
          <View style={[cardStyles.baseCard, Shadows.md]}>
            <View style={cardStyles.cardHeaderCentered}>
              <IconSymbol name="info.circle" size={24} color={colors.azulOscuro} />
              <ThemedText style={textStyles.cardTitleCentered}>
                Información del Sistema
              </ThemedText>
            </View>
            
            <View style={styles.infoList}>
              <View style={styles.infoItem}>
                <ThemedText style={textStyles.infoLabel}>Hora de actualización:</ThemedText>
                <ThemedText style={textStyles.infoValue}>{diagnosticInfo.timestamp}</ThemedText>
              </View>
              
              <View style={styles.infoItem}>
                <ThemedText style={textStyles.infoLabel}>Bluetooth habilitado:</ThemedText>
                <ThemedText style={[textStyles.infoValue, { color: diagnosticInfo.bluetoothEnabled ? colors.success : colors.error }]}>
                  {diagnosticInfo.bluetoothEnabled ? 'Sí' : 'No'}
                </ThemedText>
              </View>
              
              <View style={styles.infoItem}>
                <ThemedText style={textStyles.infoLabel}>Dispositivos emparejados:</ThemedText>
                <ThemedText style={textStyles.infoValue}>{diagnosticInfo.pairedDevicesCount}</ThemedText>
              </View>
              
              <View style={styles.infoItem}>
                <ThemedText style={textStyles.infoLabel}>Versión de la app:</ThemedText>
                <ThemedText style={textStyles.infoValue}>{diagnosticInfo.appVersion}</ThemedText>
              </View>
              
              <View style={styles.infoItem}>
                <ThemedText style={textStyles.infoLabel}>Plataforma:</ThemedText>
                <ThemedText style={textStyles.infoValue}>{diagnosticInfo.platform}</ThemedText>
              </View>
            </View>
          </View>
        )}

        {/* Herramientas de Diagnóstico */}
        <View style={[cardStyles.baseCard, Shadows.md]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol name="wrench.and.screwdriver" size={24} color={colors.azulClaro} />
            <ThemedText style={textStyles.cardTitleCentered}>
              Herramientas de Diagnóstico
            </ThemedText>
          </View>
          
          <View style={styles.toolsButtons}>
            <Pressable
              onPress={runConnectionTest}
              disabled={isRunningTest}
              style={[
                buttonStyles.rectangularButton,
                { backgroundColor: colors.azulOscuro },
                isRunningTest && { opacity: 0.6 }
              ]}
            >
              <IconSymbol 
                name={isRunningTest ? "arrow.clockwise" : "checkmark.circle"} 
                size={20} 
                color={colors.blanco} 
              />
              <ThemedText style={[buttonStyles.buttonText, { color: colors.blanco }]}>
                {isRunningTest ? 'Ejecutando...' : 'Test de Conexión'}
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={loadDiagnosticInfo}
              style={[buttonStyles.rectangularButton, { backgroundColor: colors.azulClaro }]}
            >
              <IconSymbol name="arrow.clockwise" size={20} color={colors.blanco} />
              <ThemedText style={[buttonStyles.buttonText, { color: colors.blanco }]}>
                Actualizar Información
              </ThemedText>
            </Pressable>
          </View>
        </View>

        {/* Dispositivos Emparejados */}
        <View style={[cardStyles.baseCard, Shadows.md]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol name="list.bullet" size={24} color={colors.azulOscuro} />
            <ThemedText style={textStyles.cardTitleCentered}>
              Dispositivos Emparejados
            </ThemedText>
          </View>
          
          {pairedDevices.length > 0 ? (
            <View style={styles.devicesList}>
              {pairedDevices.map((device) => (
                <View key={device.id} style={styles.deviceItem}>
                  <View style={styles.deviceInfo}>
                    <ThemedText style={[textStyles.infoLabel, { color: colors.azulOscuro }]}>
                      {device.name || 'Dispositivo sin nombre'}
                    </ThemedText>
                    <ThemedText style={[textStyles.infoValue, { fontSize: 12 }]}>
                      {device.address}
                    </ThemedText>
                  </View>
                  
                  {device.id === connectedDevice?.id && (
                    <View style={[styles.connectedBadge, { backgroundColor: colors.success }]}>
                      <ThemedText style={[styles.connectedText, { color: colors.blanco }]}>
                        CONECTADO
                      </ThemedText>
                    </View>
                  )}
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.noDevicesContainer}>
              <IconSymbol name="exclamationmark.triangle" size={40} color={colors.azulClaro} />
              <ThemedText style={[textStyles.infoValue, { color: colors.azulOscuro, textAlign: 'center' }]}>
                No hay dispositivos emparejados
              </ThemedText>
              <ThemedText style={[textStyles.infoValue, { textAlign: 'center', fontSize: 14 }]}>
                Ve a "Conexión" para emparejar dispositivos
              </ThemedText>
            </View>
          )}
        </View>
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
  connectionInfo: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  connectedInfo: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  disconnectedInfo: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  infoList: {
    gap: Spacing.sm,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  toolsButtons: {
    gap: Spacing.md,
  },
  devicesList: {
    gap: Spacing.sm,
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    backgroundColor: 'rgba(133, 182, 212, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(133, 182, 212, 0.3)',
  },
  deviceInfo: {
    flex: 1,
  },
  connectedBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  connectedText: {
    fontSize: 10,
    fontWeight: '600',
  },
  noDevicesContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.sm,
  },
});
