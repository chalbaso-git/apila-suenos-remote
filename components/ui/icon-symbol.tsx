// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'chevron.up': 'keyboard-arrow-up',
  'chevron.down': 'keyboard-arrow-down',
  'arrow.up': 'arrow-upward',
  'arrow.down': 'arrow-downward',
  'triangle.fill': 'play-arrow',
  'gamecontroller': 'games',
  'wifi': 'wifi',
  'wifi.slash': 'wifi-off',
  'checkmark.circle.fill': 'check-circle',
  'xmark.circle.fill': 'cancel',
  'minus.circle': 'remove-circle',
  'stop.circle': 'stop',
  'magnifyingglass': 'search',
  'magnifyingglass.circle.fill': 'search',
  'power': 'power-settings-new',
  'speaker.slash': 'volume-off',
  'speaker.minus': 'volume-down',
  'speaker.plus': 'volume-up',
  'backward': 'skip-previous',
  'playpause': 'play-arrow',
  'forward': 'skip-next',
  'paperplane': 'send',
  'trash': 'delete',
  'link': 'link',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  readonly name: IconSymbolName;
  readonly size?: number;
  readonly color: string | OpaqueColorValue;
  readonly style?: StyleProp<TextStyle>;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
