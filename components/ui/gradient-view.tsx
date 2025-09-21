import { Gradients } from '@/constants/design-system';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ViewStyle } from 'react-native';

interface GradientViewProps {
  readonly gradient?: keyof typeof Gradients;
  readonly colors?: readonly [string, string, ...string[]];
  readonly style?: ViewStyle;
  readonly children?: React.ReactNode;
  readonly start?: { x: number; y: number };
  readonly end?: { x: number; y: number };
}

export function GradientView({ 
  gradient = 'primary', 
  colors, 
  style, 
  children,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 }
}: GradientViewProps) {
  const gradientColors = colors || Gradients[gradient];
  
  return (
    <LinearGradient
      colors={gradientColors as readonly [string, string, ...string[]]}
      start={start}
      end={end}
      style={style}
    >
      {children}
    </LinearGradient>
  );
}