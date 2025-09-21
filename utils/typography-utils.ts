/**
 * Utilidades de Tipografía ApilaSueños
 * 
 * Este archivo contiene utilidades para implementar consistentemente
 * las fuentes Nunito y Quicksand en toda la aplicación.
 */

import { Typography } from '@/constants/design-system';
import { Platform } from 'react-native';

/**
 * Configuración de fuentes por plataforma
 * React Native requiere nombres específicos según la plataforma
 */
export const PlatformFonts = {
  ios: {
    nunito: {
      regular: 'Nunito-Regular',
      medium: 'Nunito-Medium', 
      semiBold: 'Nunito-SemiBold',
      bold: 'Nunito-Bold',
    },
    quicksand: {
      regular: 'Quicksand-Regular',
      medium: 'Quicksand-Medium',
      semiBold: 'Quicksand-SemiBold',
      bold: 'Quicksand-Bold',
    }
  },
  android: {
    nunito: {
      regular: 'nunito_regular',
      medium: 'nunito_medium',
      semiBold: 'nunito_semibold', 
      bold: 'nunito_bold',
    },
    quicksand: {
      regular: 'quicksand_regular',
      medium: 'quicksand_medium',
      semiBold: 'quicksand_semibold',
      bold: 'quicksand_bold',
    }
  },
  web: {
    nunito: {
      regular: 'Nunito, sans-serif',
      medium: 'Nunito, sans-serif',
      semiBold: 'Nunito, sans-serif',
      bold: 'Nunito, sans-serif',
    },
    quicksand: {
      regular: 'Quicksand, sans-serif',
      medium: 'Quicksand, sans-serif', 
      semiBold: 'Quicksand, sans-serif',
      bold: 'Quicksand, sans-serif',
    }
  }
};

/**
 * Función para obtener el nombre correcto de la fuente según la plataforma
 */
export const getFontFamily = (family: 'nunito' | 'quicksand', weight: 'regular' | 'medium' | 'semiBold' | 'bold' = 'regular') => {
  let platform: 'ios' | 'android' | 'web';
  
  if (Platform.OS === 'ios') {
    platform = 'ios';
  } else if (Platform.OS === 'android') {
    platform = 'android';
  } else {
    platform = 'web';
  }
  
  return PlatformFonts[platform][family][weight];
};

/**
 * Estilos de texto predefinidos con fuentes correctas
 * Listos para usar en componentes
 */
export const TextStyles = {
  // Títulos principales - Nunito Bold
  title1: {
    ...Typography.h1,
    fontFamily: getFontFamily('nunito', 'bold'),
  },
  title2: {
    ...Typography.h2,
    fontFamily: getFontFamily('nunito', 'bold'),
  },
  
  // Subtítulos - Nunito Semibold
  subtitle1: {
    ...Typography.h3,
    fontFamily: getFontFamily('nunito', 'semiBold'),
  },
  subtitle2: {
    ...Typography.h4,
    fontFamily: getFontFamily('nunito', 'semiBold'),
  },
  
  // Texto general - Quicksand Regular
  body1: {
    ...Typography.body,
    fontFamily: getFontFamily('quicksand', 'regular'),
  },
  body2: {
    ...Typography.bodyLarge,
    fontFamily: getFontFamily('quicksand', 'regular'),
  },
  body3: {
    ...Typography.bodySmall,
    fontFamily: getFontFamily('quicksand', 'regular'),
  },
  
  // Botones - Nunito Semibold
  button: {
    ...Typography.button,
    fontFamily: getFontFamily('nunito', 'semiBold'),
  },
  buttonSmall: {
    ...Typography.buttonSmall,
    fontFamily: getFontFamily('nunito', 'semiBold'),
  },
  buttonLarge: {
    ...Typography.buttonLarge,
    fontFamily: getFontFamily('nunito', 'semiBold'),
  },
  
  // Etiquetas - Quicksand Medium
  label: {
    ...Typography.label,
    fontFamily: getFontFamily('quicksand', 'medium'),
  },
  
  // Navegación - Quicksand Medium
  navigation: {
    ...Typography.navigation,
    fontFamily: getFontFamily('quicksand', 'medium'),
  },
  
  // Caption - Quicksand Regular
  caption: {
    ...Typography.caption,
    fontFamily: getFontFamily('quicksand', 'regular'),
  },
};

/**
 * HOC para aplicar automáticamente estilos de texto
 * Uso: <Text style={withTextStyle('title1', { color: 'red' })}>Título</Text>
 */
export const withTextStyle = (textStyle: keyof typeof TextStyles, additionalStyle = {}) => {
  return [TextStyles[textStyle], additionalStyle];
};

/**
 * Instrucciones para instalar las fuentes
 * 
 * Para usar estas fuentes en la aplicación:
 * 
 * 1. Descargar las fuentes Nunito y Quicksand desde Google Fonts
 * 2. Colocar los archivos .ttf en assets/fonts/
 * 3. Configurar react-native.config.js:
 * 
 * module.exports = {
 *   project: {
 *     ios: {},
 *     android: {},
 *   },
 *   assets: ['./assets/fonts/'],
 * };
 * 
 * 4. Ejecutar: npx react-native link
 * 5. Para Expo: Usar expo-font para cargar las fuentes
 */