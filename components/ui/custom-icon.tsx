import React from 'react';
import { Image, ImageStyle, StyleProp } from 'react-native';

interface CustomIconProps {
  name: 'up' | 'down';
  size?: number;
  style?: StyleProp<ImageStyle>;
  tintColor?: string;
}

/**
 * Componente para iconos personalizados de la aplicación
 * Maneja los iconos up.jpg y down.jpg con soporte para tintColor
 */
export const CustomIcon: React.FC<CustomIconProps> = ({ 
  name, 
  size = 48, 
  style, 
  tintColor 
}) => {
  // Mapeo de nombres a rutas de archivos
  const iconSources = {
    up: require('@/assets/images/up.jpg'),
    down: require('@/assets/images/down.jpg'),
  };

  const iconStyle: ImageStyle = {
    width: size,
    height: size,
    resizeMode: 'contain',
    ...(tintColor && { tintColor }),
  };

  return (
    <Image
      source={iconSources[name]}
      style={[iconStyle, style]}
    />
  );
};

/**
 * Hook para obtener rutas de iconos dinámicamente
 */
export const useCustomIcon = (name: 'up' | 'down') => {
  const iconSources = {
    up: require('@/assets/images/up.jpg'),
    down: require('@/assets/images/down.jpg'),
  };

  return iconSources[name];
};