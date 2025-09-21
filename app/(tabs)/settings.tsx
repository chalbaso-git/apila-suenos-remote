import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ScreenContainer } from '@/components/screen-container';
import { SimpleThemeSelector } from '@/components/simple-theme-selector';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { BorderRadius, Shadows, Spacing, Typography } from '@/constants/design-system';
import { useTheme } from '@/contexts/theme-context';
import { useCardStyles, useTextStyles } from '@/styles/standard-styles';

export default function SettingsScreen() {
  // Use theme context instead of useAppColors
  const { colors } = useTheme();
  const cardStyles = useCardStyles();
  const textStyles = useTextStyles();

  // Additional adaptive styles for specific elements
  const adaptiveStyles = useMemo(() => StyleSheet.create({
    appHeaderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.md,
      padding: Spacing.sm,
      backgroundColor: colors.azulCieloTransparente,
      borderRadius: BorderRadius.md,
    },
    appName: {
      ...Typography.h2,
      marginBottom: 4,
      color: colors.azulOscuro,
    },
    appVersion: {
      ...Typography.caption,
      color: colors.azulClaro,
      fontWeight: '500',
    },
    appDescription: {
      ...Typography.bodySmall,
      color: colors.azulClaro,
      textAlign: 'center',
      fontStyle: 'italic',
    },
    footerText: {
      ...Typography.caption,
      textAlign: 'center',
      color: colors.azulClaro,
    },
  }), [colors]);

  return (
    <ScreenContainer>
      <ParallaxScrollView
        headerBackgroundColor={{ light: colors.backgroundApp, dark: colors.backgroundApp }}
        headerImage={<></>}>
      
      <ThemedView 
        style={[styles.mainContainer]} 
        lightColor={colors.backgroundApp} 
        darkColor={colors.backgroundApp}
      >
        {/* Header */}
        <ThemedView style={[styles.standardTitleContainer]} lightColor="transparent" darkColor="transparent">
          <ThemedText type="title">Configuración</ThemedText>
          <ThemedText style={textStyles.standardSubtitle}>
            Personaliza tu experiencia ApilaSueños
          </ThemedText>
        </ThemedView>

      {/* App Info Card */}
      <ThemedView style={[cardStyles.baseCard, Shadows.md, styles.infoCard]}>
        <ThemedView style={[adaptiveStyles.appHeaderContainer]}>
          <IconSymbol name="smartphone" size={40} color={colors.azulOscuro} />
          <ThemedView style={[styles.appInfo]} lightColor="transparent" darkColor="transparent">
            <ThemedText style={[adaptiveStyles.appName]}>
              ApilaSueños
            </ThemedText>
            <ThemedText style={[adaptiveStyles.appVersion]}>
              Versión 1.0.0 • HC-06 + L293D + Motor Paso a Paso
            </ThemedText>
          </ThemedView>
        </ThemedView>
        
        <ThemedText style={[adaptiveStyles.appDescription]}>
          Control inteligente de cama motorizada via HC-06 Bluetooth con driver L293D para motor paso a paso.
        </ThemedText>
      </ThemedView>

      {/* Settings Sections */}
      <ThemedView style={[cardStyles.baseCard, Shadows.md, styles.sectionCard]}>
        <ThemedText style={textStyles.cardTitleCentered}>
          🎨 Apariencia
        </ThemedText>
        
        {/* Theme Selector */}
        <SimpleThemeSelector />
      </ThemedView>

      {/* About Section */}
      <ThemedView style={[cardStyles.baseCard, Shadows.md, styles.sectionCard]}>
        <ThemedText style={textStyles.cardTitleCentered}>
          ℹ️ Acerca de
        </ThemedText>
        
        <ThemedView style={[styles.aboutContent]} lightColor="transparent" darkColor="transparent">
          <ThemedView style={[styles.aboutItem]} lightColor="transparent" darkColor="transparent">
            <IconSymbol name="antenna.radiowaves.left.and.right" size={20} color={colors.azulOscuro} />
            <ThemedView style={[styles.aboutText]} lightColor="transparent" darkColor="transparent">
              <ThemedText style={textStyles.infoLabel}>
                Módulo Bluetooth
              </ThemedText>
              <ThemedText style={textStyles.infoValue}>
                HC-06 Classic • 9600 baudios • SPP Protocol
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={[styles.aboutItem]} lightColor="transparent" darkColor="transparent">
            <IconSymbol name="memorychip" size={20} color={colors.azulOscuro} />
            <ThemedView style={[styles.aboutText]} lightColor="transparent" darkColor="transparent">
              <ThemedText style={textStyles.infoLabel}>
                Driver de Motor
              </ThemedText>
              <ThemedText style={textStyles.infoValue}>
                L293D Dual H-Bridge • 600mA por canal
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={[styles.aboutItem]} lightColor="transparent" darkColor="transparent">
            <IconSymbol name="checkmark.shield" size={20} color={colors.azulOscuro} />
            <ThemedView style={[styles.aboutText]} lightColor="transparent" darkColor="transparent">
              <ThemedText style={textStyles.infoLabel}>
                Motor y Control
              </ThemedText>
              <ThemedText style={textStyles.infoValue}>
                Motor Paso a Paso • 12V • Control preciso
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={[styles.aboutItem]} lightColor="transparent" darkColor="transparent">
            <IconSymbol name="gearshape.2" size={20} color={colors.azulClaro} />
            <ThemedView style={[styles.aboutText]} lightColor="transparent" darkColor="transparent">
              <ThemedText style={textStyles.infoLabel}>
                Protocolo de Comandos
              </ThemedText>
              <ThemedText style={textStyles.infoValue}>
                '1' = Subir • '0' = Bajar • Control directo
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={[styles.aboutItem]} lightColor="transparent" darkColor="transparent">
            <IconSymbol name="heart.fill" size={20} color={colors.naranjaClaro} />
            <ThemedView style={[styles.aboutText]} lightColor="transparent" darkColor="transparent">
              <ThemedText style={textStyles.infoLabel}>
                Desarrollado con
              </ThemedText>
              <ThemedText style={textStyles.infoValue}>
                React Native • TypeScript • Expo
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      {/* Footer */}
      <ThemedView style={[styles.footer]} lightColor="transparent" darkColor="transparent">
        <ThemedText style={[adaptiveStyles.footerText]}>
          © 2025 ApilaSueños • Hecho con ❤️ para tu descanso
        </ThemedText>
      </ThemedView>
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
  standardSubtitle: {
    ...Typography.body,
    textAlign: 'center',
    opacity: 0.8,
  },
  titleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  subtitle: {
    ...Typography.body,
    textAlign: 'center',
    opacity: 0.8,
  },
  infoCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    backgroundColor: 'transparent',
  },
  appInfo: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  sectionCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h2,
    marginBottom: Spacing.md,
  },
  aboutContent: {
    gap: Spacing.md,
    backgroundColor: 'transparent',
  },
  aboutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  aboutText: {
    marginLeft: Spacing.md,
    flex: 1,
    backgroundColor: 'transparent',
  },
  aboutLabel: {
    ...Typography.label,
    marginBottom: 2,
  },
  aboutValue: {
    ...Typography.caption,
  },
  footer: {
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: 'transparent',
  },
  footerText: {
    ...Typography.caption,
    textAlign: 'center',
  },
});