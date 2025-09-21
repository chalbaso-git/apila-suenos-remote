import { useCallback, useEffect, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = '@apila_theme_mode';

// Helper function to safely use AsyncStorage
const getAsyncStorage = () => {
  try {
    // Dynamic import to avoid issues in development
    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
    
    // Test if AsyncStorage is actually available (not null)
    if (!AsyncStorage || AsyncStorage === null) {
      console.warn('AsyncStorage module is null, using memory storage');
      return null;
    }
    
    return AsyncStorage;
  } catch {
    console.warn('AsyncStorage not available, using memory storage');
    return null;
  }
};

// Safe AsyncStorage operations
const safeGetItem = async (key: string): Promise<string | null> => {
  const AsyncStorage = getAsyncStorage();
  if (!AsyncStorage) {
    return memoryStorage[key] || null;
  }
  
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    console.warn('AsyncStorage getItem failed, using memory fallback');
    return memoryStorage[key] || null;
  }
};

const safeSetItem = async (key: string, value: string): Promise<void> => {
  const AsyncStorage = getAsyncStorage();
  if (!AsyncStorage) {
    memoryStorage[key] = value;
    return;
  }
  
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    console.warn('AsyncStorage setItem failed, using memory fallback');
    memoryStorage[key] = value;
  }
};

// Memory fallback for when AsyncStorage is not available
let memoryStorage: { [key: string]: string } = {};

export function useThemeManager() {
  const systemColorScheme = useSystemColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>('light'); // Default to light mode
  const [isLoading, setIsLoading] = useState(true);

  // Calculate the actual color scheme based on theme mode
  const colorScheme = themeMode === 'system' ? systemColorScheme : themeMode;

  // Load theme preference from storage
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await safeGetItem(THEME_STORAGE_KEY);
        
        if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
          setThemeMode(savedTheme as ThemeMode);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  // Save theme preference to storage
  const updateThemeMode = useCallback(async (newMode: ThemeMode) => {
    setThemeMode(newMode);
    await safeSetItem(THEME_STORAGE_KEY, newMode);
  }, []);

  return {
    themeMode,
    colorScheme: colorScheme ?? 'light',
    updateThemeMode,
    isLoading,
  };
}