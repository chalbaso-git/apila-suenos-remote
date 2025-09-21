import { ModernMockIndicator } from '@/components/modern-mock-indicator';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ScreenContainer } from '@/components/screen-container';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { BorderRadius, Shadows, Spacing } from '@/constants/design-system';
import { useTheme } from '@/contexts/theme-context';
import { useBluetoothStore } from '@/store/bluetooth-store';
import { useBadgeStyles, useButtonStyles, useCardStyles, useTextStyles } from '@/styles/standard-styles';
import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  // Estados para controlar la interfaz
  const [isUpPressed, setIsUpPressed] = useState(false);
  const [isDownPressed, setIsDownPressed] = useState(false);
  const { connectedDevice, isBluetoothEnabled, motorStatus } = useBluetoothStore();
  
  // Use theme context
  const { colors } = useTheme();
  const cardStyles = useCardStyles();
  const buttonStyles = useButtonStyles();
  const badgeStyles = useBadgeStyles();
  const textStyles = useTextStyles();
  
  // Additional adaptive styles for layout
  const adaptiveStyles = useMemo(() => StyleSheet.create({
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
    primaryCard: {
      backgroundColor: colors.azulCieloTransparente,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginHorizontal: Spacing.md,
      marginVertical: Spacing.sm,
      borderWidth: 2,
      borderColor: colors.azulClaro,
      zIndex: 1,
      minHeight: 120,
    },
  }), [colors]);

  // Helper functions for motor status
  const getMotorStatusColor = () => {
    if (!connectedDevice) return colors.error;
    if (motorStatus === 'idle') return colors.success;
    return colors.warning;
  };

  const getMotorStatusText = () => {
    if (!connectedDevice) return 'Detenido';
    switch (motorStatus) {
      case 'raising': return 'Subiendo';
      case 'lowering': return 'Bajando';
      case 'idle':
      default: return 'Iniciado';
    }
  };

  // Funciones de control del motor paso a paso via HC-06 + L293D
  const raiseBed = async () => {
    try {
      // HC-06 Bluetooth → Arduino → L293D → Motor Paso a Paso - envía comando '1'
      console.log('Raising bed - sending command: 1 via HC-06 to L293D');
      const success = await useBluetoothStore.getState().raiseBed();
      if (!success) {
        Alert.alert('Error', 'No se pudo enviar el comando para subir la cama');
      }
    } catch (error) {
      console.error('Error raising bed:', error);
      Alert.alert('Error', 'Error al enviar comando para subir la cama');
    }
  };

  const lowerBed = async () => {
    try {
      // HC-06 Bluetooth → Arduino → L293D → Motor Paso a Paso - envía comando '0'
      console.log('Lowering bed - sending command: 0 via HC-06 to L293D');
      const success = await useBluetoothStore.getState().lowerBed();
      if (!success) {
        Alert.alert('Error', 'No se pudo enviar el comando para bajar la cama');
      }
    } catch (error) {
      console.error('Error lowering bed:', error);
      Alert.alert('Error', 'Error al enviar comando para bajar la cama');
    }
  };

  const handleUpPress = async () => {
    try {
      setIsUpPressed(true);
      await raiseBed();
    } catch (error) {
      console.error('Error raising bed:', error);
      Alert.alert('Error', 'No se pudo ejecutar el comando de subir');
    } finally {
      setIsUpPressed(false);
    }
  };

  const handleDownPress = async () => {
    try {
      setIsDownPressed(true);
      await lowerBed();
    } catch (error) {
      console.error('Error lowering bed:', error);
      Alert.alert('Error', 'No se pudo ejecutar el comando de bajar');
    } finally {
      setIsDownPressed(false);
    }
  };

  return (
    <ScreenContainer>
      <ParallaxScrollView
        headerBackgroundColor={{ light: colors.backgroundApp, dark: colors.backgroundApp }}
        headerImage={<></>}>
      
      <ThemedView 
        style={adaptiveStyles.mainContainer}
        lightColor={colors.backgroundApp} 
        darkColor={colors.backgroundApp}
      >
        
        <ThemedView style={adaptiveStyles.standardTitleContainer} lightColor="transparent" darkColor="transparent">
          <View style={[adaptiveStyles.primaryCard, Shadows.md, styles.titleCard]}>
            <Image
              source={require('@/assets/images/tittle.png')}
              style={styles.titleImage}
              contentFit="contain"
            />
            <ThemedText style={[textStyles.standardSubtitle, styles.subtitleInCard]}>
              Eleva tu descanso, duplica tu espacio
            </ThemedText>
          </View>
        </ThemedView>

        <ModernMockIndicator />

        {/* Estado de Conexión */}
        <View style={[cardStyles.baseCard, Shadows.md, styles.connectionCard]}>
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
            <View style={styles.infoItem}>
              <ThemedText style={[textStyles.infoLabel]}>Bluetooth:</ThemedText>
              <View style={[badgeStyles.statusBadgeContainer, { backgroundColor: isBluetoothEnabled ? colors.success : colors.error }]}>
                <ThemedText style={badgeStyles.statusBadgeText}>{isBluetoothEnabled ? 'Habilitado' : 'Deshabilitado'}</ThemedText>
              </View>
            </View>
            
            <View style={styles.infoItem}>
              <ThemedText style={[textStyles.infoLabel]}>Dispositivo Conectado:</ThemedText>
              <ThemedText style={[textStyles.infoValue, { 
                color: connectedDevice ? colors.success : colors.error 
              }]}>
                {connectedDevice?.name || 'Ninguno'}
              </ThemedText>
            </View>
          </View>
        </View>

        {/* Controles de la Cama */}
        <View style={[cardStyles.baseCard, Shadows.md, styles.controlsCard]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol name="bed.double.fill" size={24} color={colors.azulOscuro} />
            <ThemedText style={textStyles.cardTitleCentered}>
              Controles de Posición
            </ThemedText>
          </View>
          
          <View style={styles.controlsContainer}>
            {/* Botón Subir */}
            <Pressable
              onPress={handleUpPress}
              disabled={!connectedDevice || isUpPressed}
              style={[
                buttonStyles.rectangularButton, 
                styles.imageButton,
                { 
                  backgroundColor: colors.azulOscuro,
                  opacity: !connectedDevice ? 0.5 : 1
                }
              ]}
            >
              <Image
                source={require('@/assets/images/up.png')}
                style={styles.controlImage}
                contentFit="contain"
              />
              <ThemedText style={[buttonStyles.buttonText]}>
                SUBIR
              </ThemedText>
            </Pressable>

            {/* Botón Bajar */}
            <Pressable
              onPress={handleDownPress}
              disabled={!connectedDevice || isDownPressed}
              style={[
                buttonStyles.rectangularButton, 
                buttonStyles.imageButton,
                { 
                  backgroundColor: colors.azulClaro,
                  opacity: !connectedDevice ? 0.5 : 1
                }
              ]}
            >
              <Image
                source={require('@/assets/images/down.png')}
                style={styles.controlImage}
                contentFit="contain"
              />
              <ThemedText style={[buttonStyles.buttonText]}>
                BAJAR
              </ThemedText>
            </Pressable>
          </View>
        </View>

        {/* Estado del Motor */}
        <View style={[cardStyles.baseCard, Shadows.md, styles.statusCard]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol name="gear" size={24} color={colors.azulClaro} />
            <ThemedText style={textStyles.cardTitleCentered}>
              Estado del Motor
            </ThemedText>
          </View>
          
          <View style={styles.statusInfo}>
            <View style={[badgeStyles.statusBadgeContainer, { 
              backgroundColor: getMotorStatusColor()
            }]}>
              <ThemedText style={[badgeStyles.statusBadgeText, { 
                color: colors.blanco
              }]}>
                {getMotorStatusText()}
              </ThemedText>
            </View>
          </View>
        </View>

        {/* Información */}
        <View style={[cardStyles.baseCard, Shadows.md, styles.infoCard]}>
          <View style={cardStyles.cardHeaderCentered}>
            <IconSymbol name="info.circle.fill" size={24} color={colors.azulOscuro} />
            <ThemedText style={textStyles.cardTitleCentered}>
              Información
            </ThemedText>
          </View>
          
          <View style={styles.infoList}>
            <ThemedText style={[textStyles.infoValue, { textAlign: 'center' }]}>
              Esta aplicación te permite controlar tu cama motorizada ApilaSueños a través de Bluetooth.
            </ThemedText>
            <ThemedText style={[textStyles.infoValue, { textAlign: 'center', marginTop: Spacing.sm }]}>
              Ve a la pestaña "Conexión" para conectar tu dispositivo HC-06.
            </ThemedText>
          </View>
        </View>
      </ThemedView>
    </ParallaxScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  titleCard: {
    alignItems: 'center',
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.md,
    maxWidth: 568,
    alignSelf: 'center',
    width: '100%',
  },
  titleImage: {
    width: '90%',
    height: 85,
    alignSelf: 'center',
    marginBottom: Spacing.sm,
  },
  subtitleInCard: {
    textAlign: 'center',
    marginTop: 0,
  },
  connectionCard: {
    zIndex: 1,
  },
  connectionInfo: {
    gap: Spacing.sm,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  controlsCard: {
    // Card específica sin sobrescribir tamaños base
  },
  controlsContainer: {
    gap: Spacing.md,
    alignItems: 'center',
  },
  imageButton: {
    flexDirection: 'column',
    gap: Spacing.sm,
    minHeight: 120,
  },
  controlImage: {
    width: 60,
    height: 60,
  },
  statusCard: {
    // Card específica sin sobrescribir tamaños base
  },
  statusInfo: {
    alignItems: 'center',
  },
  infoCard: {
    // Card específica sin sobrescribir tamaños base
  },
  infoList: {
    gap: Spacing.sm,
  },
});
