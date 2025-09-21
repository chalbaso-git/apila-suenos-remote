import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

interface RemoteControlButtonProps {
  readonly onPress: () => void;
  readonly icon?: string;
  readonly label: string;
  readonly style?: ViewStyle;
  readonly disabled?: boolean;
  readonly size?: 'small' | 'medium' | 'large';
}

export function RemoteControlButton({ 
  onPress, 
  icon, 
  label, 
  style, 
  disabled = false,
  size = 'medium'
}: RemoteControlButtonProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  const buttonSize = {
    small: { width: 60, height: 60 },
    medium: { width: 80, height: 80 },
    large: { width: 100, height: 100 }
  }[size];
  
  const iconSize = {
    small: 20,
    medium: 28,
    large: 36
  }[size];

  let fontSize: number;
  if (size === 'small') {
    fontSize = 10;
  } else if (size === 'medium') {
    fontSize = 12;
  } else {
    fontSize = 14;
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        buttonSize,
        {
          backgroundColor: disabled ? colors.tabIconDefault : colors.tint,
          borderColor: colors.icon,
        },
        style
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <ThemedView style={styles.buttonContent}>
        {icon && (
          <IconSymbol
            name={icon as any}
            size={iconSize}
            color={disabled ? colors.tabIconDefault : '#FFFFFF'}
          />
        )}
        <ThemedText
          style={[
            styles.buttonText,
            { 
              color: disabled ? colors.tabIconDefault : '#FFFFFF',
              fontSize,
              textShadowColor: 'rgba(0,0,0,0.8)',
              textShadowOffset: {width: 1, height: 1},
              textShadowRadius: 2,
            }
          ]}
        >
          {label}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    margin: 6,
    borderWidth: 1,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    gap: 4,
  },
  buttonText: {
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 16,
  },
});