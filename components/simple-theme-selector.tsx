import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { BorderRadius, Spacing, Typography } from '@/constants/design-system';
import { useTheme } from '@/contexts/theme-context';
import React from 'react';
import { Pressable, StyleSheet, Switch } from 'react-native';

export function SimpleThemeSelector() {
  const { themeMode, updateThemeMode, colors } = useTheme();

  return (
    <ThemedView style={styles.container}>
      {/* Dark Mode Toggle */}
      <ThemedView style={[styles.settingItem, { backgroundColor: colors.backgroundPrimary }]}>
        <ThemedView style={styles.settingLeft}>
          <IconSymbol 
            name={themeMode === 'dark' ? "moon.fill" : "sun.max.fill"} 
            size={24} 
            color={colors.azulOscuro} 
          />
          <ThemedView style={styles.settingText}>
            <ThemedText style={[styles.settingLabel, { color: colors.azulOscuro }]}>
              Modo Oscuro
            </ThemedText>
            <ThemedText style={[styles.settingDescription, { color: colors.azulClaro }]}>
              {themeMode === 'dark' ? 'Tema oscuro activado' : 'Tema claro activado'}
            </ThemedText>
          </ThemedView>
        </ThemedView>
        
        <Switch
          value={themeMode === 'dark'}
          onValueChange={(value) => updateThemeMode(value ? 'dark' : 'light')}
          trackColor={{ 
            false: colors.azulCieloTransparente, 
            true: colors.azulOscuro 
          }}
          thumbColor={colors.blanco}
        />
      </ThemedView>

      {/* System Mode Option */}
      <Pressable
        style={[
          styles.settingItem,
          { 
            backgroundColor: colors.backgroundPrimary,
            borderColor: themeMode === 'system' ? colors.azulOscuro : colors.azulCieloTransparente,
            borderWidth: themeMode === 'system' ? 2 : 1,
          }
        ]}
        onPress={() => updateThemeMode('system')}
      >
        <ThemedView style={styles.settingLeft}>
          <IconSymbol 
            name="gear" 
            size={24} 
            color={themeMode === 'system' ? colors.azulOscuro : colors.azulClaro} 
          />
          <ThemedView style={styles.settingText}>
            <ThemedText style={[
              styles.settingLabel, 
              { 
                color: colors.azulOscuro,
                fontWeight: themeMode === 'system' ? '600' : '500'
              }
            ]}>
              Seguir sistema
            </ThemedText>
            <ThemedText style={[styles.settingDescription, { color: colors.azulClaro }]}>
              Cambiar automáticamente según el dispositivo
            </ThemedText>
          </ThemedView>
        </ThemedView>
        
        {themeMode === 'system' && (
          <IconSymbol name="checkmark.circle.fill" size={20} color={colors.azulOscuro} />
        )}
      </Pressable>

      {/* Tip */}
      <ThemedView style={[styles.tip, { backgroundColor: colors.azulCieloTransparente }]}>
        <IconSymbol name="lightbulb.fill" size={16} color={colors.naranjaClaro} />
        <ThemedText style={[styles.tipText, { color: colors.azulClaro }]}>
          El modo claro está optimizado para ApilaSueños
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    elevation: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'transparent',
  },
  settingText: {
    marginLeft: Spacing.md,
    flex: 1,
    backgroundColor: 'transparent',
  },
  settingLabel: {
    ...Typography.body,
    marginBottom: 2,
  },
  settingDescription: {
    ...Typography.caption,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  tipText: {
    ...Typography.caption,
    flex: 1,
  },
});