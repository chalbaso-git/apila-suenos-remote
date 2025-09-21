import { useTheme } from '@/contexts/theme-context';
import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

interface ScreenContainerProps {
  readonly children: ReactNode;
  readonly style?: any;
}

export function ScreenContainer({ children, style }: ScreenContainerProps) {
  const { colors, colorScheme } = useTheme();
  
  // Asegurar que el fondo sea completamente opaco
  // En modo claro usamos blanco, en modo oscuro usamos el background primario oscuro
  const solidBackgroundColor = colorScheme === 'dark' ? colors.backgroundPrimary : colors.blanco;

  return (
    <View style={[styles.container, { backgroundColor: solidBackgroundColor }, style]}>
      <View style={[styles.overlay, { backgroundColor: solidBackgroundColor }]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    zIndex: 1,
  },
  overlay: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 2,
  },
});