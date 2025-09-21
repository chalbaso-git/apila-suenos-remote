import { useTheme } from '@/contexts/theme-context';
import { View, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const { colorScheme } = useTheme();
  
  // Only use provided colors or transparent by default
  let backgroundColor = 'transparent';
  
  if (lightColor && darkColor) {
    backgroundColor = colorScheme === 'dark' ? darkColor : lightColor;
  } else if (lightColor || darkColor) {
    backgroundColor = lightColor || darkColor || 'transparent';
  }

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
