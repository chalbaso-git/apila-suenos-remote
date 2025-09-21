/**
 * Configuración de Fuentes para Expo
 * 
 * Este archivo contiene la configuración necesaria para cargar
 * las fuentes Nunito y Quicksand en una aplicación Expo.
 */

export const FontsConfig = {
  // Configuración para expo-font
  fontsToLoad: {
    // Nunito - Fuente principal para títulos y elementos importantes
    'nunito-regular': require('../assets/fonts/Nunito-Regular.ttf'),
    'nunito-medium': require('../assets/fonts/Nunito-Medium.ttf'),
    'nunito-semibold': require('../assets/fonts/Nunito-SemiBold.ttf'),
    'nunito-bold': require('../assets/fonts/Nunito-Bold.ttf'),
    
    // Quicksand - Fuente secundaria para texto general
    'quicksand-regular': require('../assets/fonts/Quicksand-Regular.ttf'),
    'quicksand-medium': require('../assets/fonts/Quicksand-Medium.ttf'),
    'quicksand-semibold': require('../assets/fonts/Quicksand-SemiBold.ttf'),
    'quicksand-bold': require('../assets/fonts/Quicksand-Bold.ttf'),
  },
  
  // Lista de fuentes para verificación
  fontList: [
    'nunito-regular',
    'nunito-medium', 
    'nunito-semibold',
    'nunito-bold',
    'quicksand-regular',
    'quicksand-medium',
    'quicksand-semibold', 
    'quicksand-bold',
  ]
};

/**
 * Hook para cargar fuentes en Expo
 * 
 * Uso en App.tsx o _layout.tsx:
 * 
 * import { useFonts } from 'expo-font';
 * import { FontsConfig } from './config/fonts-config';
 * 
 * export default function App() {
 *   const [fontsLoaded] = useFonts(FontsConfig.fontsToLoad);
 *   
 *   if (!fontsLoaded) {
 *     return <AppLoading />; // o tu componente de loading
 *   }
 *   
 *   return <YourApp />;
 * }
 */

/**
 * Instrucciones de instalación:
 * 
 * 1. Instalar expo-font:
 *    npx expo install expo-font
 * 
 * 2. Crear directorio assets/fonts/
 * 
 * 3. Descargar fuentes desde Google Fonts:
 *    - Nunito: Regular, Medium, SemiBold, Bold
 *    - Quicksand: Regular, Medium, SemiBold, Bold
 * 
 * 4. Colocar archivos .ttf en assets/fonts/ con nombres:
 *    - Nunito-Regular.ttf
 *    - Nunito-Medium.ttf  
 *    - Nunito-SemiBold.ttf
 *    - Nunito-Bold.ttf
 *    - Quicksand-Regular.ttf
 *    - Quicksand-Medium.ttf
 *    - Quicksand-SemiBold.ttf
 *    - Quicksand-Bold.ttf
 * 
 * 5. Importar este archivo en tu layout principal
 * 
 * 6. Los componentes ya están configurados para usar estas fuentes
 *    a través de los estilos en standard-styles.ts
 */