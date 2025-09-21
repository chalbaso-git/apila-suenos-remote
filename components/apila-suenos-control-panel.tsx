import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { BorderRadius, Shadows, Spacing, Typography } from '@/constants/design-system';
import { BED_COMMANDS, bluetoothService } from '@/services/bluetooth-service';
import { useBluetoothStore } from '@/store/bluetooth-store';
import { useAppColors, useBadgeStyles, useCardStyles, useTextStyles } from '@/styles/standard-styles';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

export function ApilaSuenosControlPanel() {
  const { connectedDevice, pairedDevices } = useBluetoothStore();
  const [isPressed, setIsPressed] = useState<string | null>(null);
  const [continuousCommand, setContinuousCommand] = useState<number | null>(null);

  // Centralized styles
  const colors = useAppColors();
  const cardStyles = useCardStyles();
  const badgeStyles = useBadgeStyles();
  const textStyles = useTextStyles();

  const isDisabled = !connectedDevice;

  const handleBedCommandStart = async (commandType: 'SUBIR_CAMA' | 'BAJAR_CAMA') => {
    const command = BED_COMMANDS.find(cmd => cmd.type === commandType);
    if (!command) return;

    setIsPressed(commandType);
    
    // Enviar comando inmediatamente
    await bluetoothService.sendCommand(command);
    
    // Configurar envío continuo cada 100ms mientras esté presionado
    const interval = setInterval(async () => {
      await bluetoothService.sendCommand(command);
    }, 100);
    
    setContinuousCommand(interval);
  };

  const handleBedCommandEnd = (commandType: 'SUBIR_CAMA' | 'BAJAR_CAMA') => {
    setIsPressed(null);
    
    // Detener envío continuo
    if (continuousCommand) {
      clearInterval(continuousCommand);
      setContinuousCommand(null);
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header con colores ApilaSueños */}
      <View style={[styles.headerContainer, styles.header]}>
        <View style={styles.headerContent}>
          <ThemedText style={[styles.headerTitle, { 
            fontSize: 26, 
            color: colors.azulOscuro,
            textShadowColor: 'rgba(45, 93, 140, 0.3)', 
            textShadowOffset: {width: 1, height: 1}, 
            textShadowRadius: 2 
          }]}>
            ApilaSueños Control
          </ThemedText>
          <ThemedText style={[styles.headerSubtitle, { color: colors.azulOscuro }]}>
            {connectedDevice ? `Conectado a: ${connectedDevice.name}` : 'Control Inteligente de Cama'}
          </ThemedText>
          
          {/* Indicador de conexión real - solo mostrar cuando esté conectado */}
          {connectedDevice && (
            <View style={[styles.realConnectionBadge, { backgroundColor: colors.success }]}>
              <View style={[styles.realConnectionDot, { backgroundColor: colors.blanco }]} />
              <ThemedText style={[styles.realConnectionText, { color: colors.blanco }]}>
                Conectado: {connectedDevice.name}
              </ThemedText>
            </View>
          )}
        </View>
      </View>

      {/* Estado de conexión */}
      <View style={[cardStyles.baseCard, Shadows.md]}>
        <View style={styles.cardHeaderCentered}>
          <IconSymbol 
            name={connectedDevice ? "wifi" : "wifi.slash"} 
            size={28} 
            color={connectedDevice ? colors.success : colors.azulClaro} 
          />
          <ThemedText style={textStyles.cardTitleCentered}>
            Estado de Conexión
          </ThemedText>
        </View>
        
        {connectedDevice ? (
          <View style={styles.verticalContainerCentered}>
            <View style={[badgeStyles.statusBadgeContainer, { backgroundColor: colors.azulClaro, alignSelf: 'center' }]}>
              <ThemedText style={badgeStyles.statusBadgeText}>Conectado</ThemedText>
            </View>
            <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: Spacing.sm }]}>
              {connectedDevice.name}
            </ThemedText>
            <ThemedText style={[textStyles.infoValue, { textAlign: 'center', opacity: 0.8 }]}>
              {connectedDevice.address}
            </ThemedText>
          </View>
        ) : (
          <View style={styles.verticalContainerCentered}>
            <View style={[badgeStyles.statusBadgeContainer, { backgroundColor: colors.grisDeshabilitado, alignSelf: 'center' }]}>
              <ThemedText style={badgeStyles.statusBadgeText}>Desconectado</ThemedText>
            </View>
            <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: Spacing.sm }]}>
              Ve a "Conexión" para conectar tu cama
            </ThemedText>
          </View>
        )}
      </View>

      {/* Controles principales */}
      <View style={[cardStyles.baseCard, Shadows.lg]}>
        <ThemedText style={[textStyles.cardTitleCentered]}>
          Controles de Posición
        </ThemedText>
        
        <View style={styles.remoteControlContainer}>
          {/* Botón Subir - Flecha Arriba */}
          <Pressable
            onPressIn={() => handleBedCommandStart('SUBIR_CAMA')}
            onPressOut={() => handleBedCommandEnd('SUBIR_CAMA')}
            disabled={isDisabled}
            style={({ pressed }) => [
              styles.remoteButton,
              styles.remoteButtonUp,
              pressed || isPressed === 'SUBIR_CAMA' ? styles.remoteButtonPressed : null,
              isDisabled ? styles.remoteButtonDisabled : null
            ]}
          >
            <IconSymbol name="chevron.up" size={48} color="white" />
          </Pressable>

          {/* Botón Bajar - Flecha Abajo */}
          <Pressable
            onPressIn={() => handleBedCommandStart('BAJAR_CAMA')}
            onPressOut={() => handleBedCommandEnd('BAJAR_CAMA')}
            disabled={isDisabled}
            style={({ pressed }) => [
              styles.remoteButton,
              styles.remoteButtonDown,
              pressed || isPressed === 'BAJAR_CAMA' ? styles.remoteButtonPressed : null,
              isDisabled ? styles.remoteButtonDisabled : null
            ]}
          >
            <IconSymbol name="chevron.down" size={48} color="white" />
          </Pressable>
        </View>
      </View>

      {/* Camas Registradas */}
      <View style={[cardStyles.baseCard, Shadows.md]}>
        <ThemedText style={[textStyles.cardTitleCentered]}>
          Camas Registradas
        </ThemedText>
        
        {pairedDevices.length > 0 ? (
          <View style={styles.registeredDevicesList}>
            {pairedDevices.map((device) => (
              <View key={device.id} style={[styles.registeredDevice, { 
                backgroundColor: colors.azulCieloTransparente, 
                borderColor: colors.azulClaro 
              }]}>
                <View style={styles.deviceInfo}>
                  <View style={styles.deviceHeader}>
                    <IconSymbol 
                      name="bed.double.fill" 
                      size={20} 
                      color={device.id === connectedDevice?.id ? colors.success : colors.azulClaro} 
                    />
                    <ThemedText style={[styles.registeredDeviceName, { color: colors.azulOscuro }]}>
                      {device.name || 'Dispositivo sin nombre'}
                    </ThemedText>
                    {device.id === connectedDevice?.id && (
                      <View style={[styles.connectedBadge, { backgroundColor: colors.success }]}>
                        <ThemedText style={[styles.connectedBadgeText, { color: colors.blanco }]}>CONECTADA</ThemedText>
                      </View>
                    )}
                  </View>
                  <ThemedText style={[styles.registeredDeviceAddress, { color: colors.azulClaro }]}>
                    {device.address}
                  </ThemedText>
                </View>
                
                {device.id !== connectedDevice?.id && (
                  <Pressable
                    onPress={() => bluetoothService.connectToDevice(device)}
                    style={[styles.connectButton, { 
                      borderColor: colors.azulOscuro, 
                      backgroundColor: colors.azulCieloTransparente 
                    }]}
                  >
                    <ThemedText style={[styles.connectButtonText, { color: colors.azulOscuro }]}>
                      Conectar
                    </ThemedText>
                  </Pressable>
                )}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.noDevicesContainer}>
            <IconSymbol name="bed.double" size={40} color={colors.azulClaro} />
            <ThemedText style={[styles.noDevicesText, { color: colors.azulOscuro }]}>
              No hay camas registradas
            </ThemedText>
            <ThemedText style={[styles.noDevicesSubtext, { color: colors.azulClaro }]}>
              Conecta tu dispositivo HC-06 para registrar tu primera cama
            </ThemedText>
          </View>
        )}
      </View>

      {/* Advertencias de seguridad */}
      <View style={[styles.warningContainer, Shadows.sm]}>
        <View style={styles.warningHeader}>
          <IconSymbol name="info.circle" size={20} color={colors.azulOscuro} />
          <ThemedText style={[styles.warningTitle, { color: colors.azulOscuro }]}>Uso Seguro</ThemedText>
        </View>
        <View style={styles.warningList}>
          <ThemedText style={[styles.warningItem, { color: colors.azulOscuro }]}>• Verifica que no haya obstáculos</ThemedText>
          <ThemedText style={[styles.warningItem, { color: colors.azulOscuro }]}>• Supervisa el movimiento</ThemedText>
          <ThemedText style={[styles.warningItem, { color: colors.azulOscuro }]}>• Ten acceso al corte de emergencia</ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.sm,
    gap: Spacing.sm,
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
    position: 'relative',
  },

  headerContainer: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    alignItems: 'center',
    zIndex: 1,
    marginBottom: Spacing.sm,
    elevation: 6,
  },

  header: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  headerContent: {
    alignItems: 'center',
    width: '100%',
  },

  headerTitle: {
    ...Typography.h1,
    marginBottom: Spacing.xs,
  },

  headerSubtitle: {
    ...Typography.caption,
    marginBottom: Spacing.md,
  },

  realConnectionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },

  realConnectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  realConnectionText: {
    fontSize: 12,
    fontWeight: '600',
  },

  cardHeaderCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },

  verticalContainerCentered: {
    alignItems: 'center',
    gap: Spacing.sm,
  },

  remoteControlContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
  },

  remoteButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },

  remoteButtonUp: {
    backgroundColor: '#22c55e',
  },

  remoteButtonDown: {
    backgroundColor: '#ef4444',
  },

  remoteButtonPressed: {
    transform: [{ scale: 0.9 }],
    elevation: 8,
  },

  remoteButtonDisabled: {
    opacity: 0.5,
    backgroundColor: '#9ca3af',
  },

  registeredDevicesList: {
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },

  registeredDevice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    elevation: 1,
  },

  deviceInfo: {
    flex: 1,
    marginRight: Spacing.sm,
  },

  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },

  registeredDeviceName: {
    ...Typography.body,
    fontWeight: '600',
    marginLeft: Spacing.sm,
    flex: 1,
  },

  registeredDeviceAddress: {
    ...Typography.caption,
    fontSize: 12,
    marginLeft: Spacing.lg + 4,
  },

  connectedBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },

  connectedBadgeText: {
    ...Typography.caption,
    fontWeight: '600',
    fontSize: 10,
  },

  connectButton: {
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },

  connectButtonText: {
    ...Typography.button,
    fontWeight: '600',
    fontSize: 12,
  },

  noDevicesContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    gap: Spacing.sm,
  },

  noDevicesText: {
    ...Typography.body,
    fontWeight: '600',
    fontSize: 16,
  },

  noDevicesSubtext: {
    ...Typography.caption,
    textAlign: 'center',
    lineHeight: 18,
  },

  warningContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 1,
    zIndex: 1,
    marginVertical: Spacing.sm,
  },

  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },

  warningTitle: {
    ...Typography.button,
    marginLeft: Spacing.sm,
    fontWeight: '600',
  },

  warningList: {
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },

  warningItem: {
    ...Typography.caption,
    lineHeight: 20,
    fontSize: 14,
  },
});
