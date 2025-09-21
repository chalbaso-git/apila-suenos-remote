import { useThemeManager } from '@/hooks/use-theme-manager';
import { ApilaSuenosColors } from '@/styles/standard-styles';
import React, { createContext, ReactNode, useContext, useMemo } from 'react';

type ThemeContextType = {
  themeMode: 'light' | 'dark' | 'system';
  colorScheme: 'light' | 'dark';
  colors: typeof ApilaSuenosColors.light;
  updateThemeMode: (mode: 'light' | 'dark' | 'system') => Promise<void>;
  isLoading: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  readonly children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { themeMode, colorScheme, updateThemeMode, isLoading } = useThemeManager();
  const colors = ApilaSuenosColors[colorScheme];

  const value: ThemeContextType = useMemo(() => ({
    themeMode,
    colorScheme,
    colors,
    updateThemeMode,
    isLoading,
  }), [themeMode, colorScheme, colors, updateThemeMode, isLoading]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}