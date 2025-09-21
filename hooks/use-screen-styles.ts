import { useTheme } from '@/contexts/theme-context';
import { StyleSheet } from 'react-native';

export const useScreenStyles = () => {
  const { colors } = useTheme();
  
  return StyleSheet.create({
    screenContainer: {
      flex: 1,
      backgroundColor: colors.backgroundApp,
      position: 'relative',
      zIndex: 1,
    },
    contentContainer: {
      flex: 1,
      backgroundColor: colors.backgroundApp,
    },
    transparentContainer: {
      backgroundColor: 'transparent',
    },
    cardBackground: {
      backgroundColor: colors.backgroundPrimary,
    },
    overlayBackground: {
      backgroundColor: colors.azulOscuroTransparente,
    },
  });
};