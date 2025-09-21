import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { BorderRadius, Colors, Shadows, Spacing } from '@/constants/design-system';
import { useThemeManager, type ThemeMode } from '@/hooks/use-theme-manager';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

interface ThemeOption {
  mode: ThemeMode;
  label: string;
  icon: string;
  description: string;
}

const themeOptions: ThemeOption[] = [
  {
    mode: 'light',
    label: 'Claro',
    icon: 'sun.max.fill',
    description: 'Siempre modo claro',
  },
  {
    mode: 'dark',
    label: 'Oscuro',
    icon: 'moon.fill',
    description: 'Siempre modo oscuro',
  },
  {
    mode: 'system',
    label: 'Sistema',
    icon: 'gear',
    description: 'Sigue el sistema',
  },
];

export function ThemeSelector() {
  const { themeMode, colorScheme, updateThemeMode } = useThemeManager();
  const colors = Colors[colorScheme];

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.cardBackground }, Shadows.md]}>
      <ThemedView style={styles.header}>
        <IconSymbol name="paintpalette.fill" size={24} color={colors.primary} />
        <ThemedText style={[styles.title, { color: colors.text }]}>
          🎨 Tema de la Aplicación
        </ThemedText>
      </ThemedView>
      
      <ThemedText style={[styles.description, { color: colors.icon }]}>
        Personaliza la apariencia de ApilaSueños según tus preferencias
      </ThemedText>

      <View style={styles.optionsContainer}>
        {themeOptions.map((option) => (
          <Pressable
            key={option.mode}
            style={[
              styles.option,
              { 
                backgroundColor: colors.background,
                borderColor: themeMode === option.mode ? colors.primary : colors.cardBorder,
                borderWidth: themeMode === option.mode ? 2 : 1,
              }
            ]}
            onPress={() => updateThemeMode(option.mode)}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionLeft}>
                <IconSymbol 
                  name={option.icon as any} 
                  size={24} 
                  color={themeMode === option.mode ? colors.primary : colors.icon} 
                />
                <View style={styles.optionText}>
                  <ThemedText style={[
                    styles.optionLabel, 
                    { 
                      color: themeMode === option.mode ? colors.primary : colors.text,
                      fontWeight: themeMode === option.mode ? '600' : '500'
                    }
                  ]}>
                    {option.label}
                  </ThemedText>
                  <ThemedText style={[styles.optionDescription, { color: colors.icon }]}>
                    {option.description}
                  </ThemedText>
                </View>
              </View>
              
              {themeMode === option.mode && (
                <IconSymbol name="checkmark.circle.fill" size={20} color={colors.primary} />
              )}
            </View>
          </Pressable>
        ))}
      </View>

      <ThemedView style={[styles.tip, { backgroundColor: colors.background }]}>
        <IconSymbol name="lightbulb.fill" size={16} color={colors.warning} />
        <ThemedText style={[styles.tipText, { color: colors.icon }]}>
          El modo claro está optimizado para ApilaSueños y ofrece la mejor experiencia visual
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    margin: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: Spacing.lg,
  },
  optionsContainer: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  option: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    elevation: 1,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionText: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  optionLabel: {
    fontSize: 16,
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 12,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  tipText: {
    fontSize: 12,
    flex: 1,
    lineHeight: 16,
  },
});