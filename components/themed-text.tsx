import { StyleSheet, Text, type TextProps } from 'react-native';

import { Typography } from '@/constants/design-system';
import { useTheme } from '@/contexts/theme-context';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const { colorScheme, colors } = useTheme();
  
  // Use provided color or fallback to theme text color
  let color = colors.azulOscuro;
  
  if (lightColor && darkColor) {
    color = colorScheme === 'dark' ? darkColor : lightColor;
  }

  return (
    <Text
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    ...Typography.body,
  },
  defaultSemiBold: {
    ...Typography.body,
    fontWeight: '600',
  },
  title: {
    ...Typography.h1,
  },
  subtitle: {
    ...Typography.h3,
  },
  link: {
    ...Typography.body,
    color: '#0a7ea4',
  },
});
