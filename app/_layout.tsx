import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ThemeProvider, useTheme } from '@/contexts/theme-context';

function AppContent() {
  const { themeMode, colors } = useTheme();

  // Create custom theme based on our color scheme
  const customTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.azulOscuro,
      background: colors.backgroundApp,
      card: colors.backgroundPrimary,
      text: colors.azulOscuro,
      border: colors.azulCieloTransparente,
    },
  };

  const customDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: colors.azulOscuro,
      background: colors.backgroundApp,
      card: colors.backgroundPrimary,
      text: colors.azulOscuro,
      border: colors.azulCieloTransparente,
    },
  };

  return (
    <NavigationThemeProvider value={themeMode === 'dark' ? customDarkTheme : customTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
