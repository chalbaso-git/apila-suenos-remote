import { BorderRadius, Spacing, Typography } from "@/constants/design-system";
import { StyleSheet } from "react-native";

export const ApilaSuenosColors = {
  light: {
    azulOscuro: "#2D5D8C",
    azulClaro: "#85B6D4",
    naranjaClaro: "#F3D295",
    azulCielo: "#B3E0F2",
    blanco: "#FFFFFF",
    azulOscuroPressed: "#1E4A73",
    azulClaroPressed: "#6AA0C7",
    success: "#2D5D8C",
    error: "#F3D295",
    warning: "#F3D295",
    grisDeshabilitado: "#888888",
    azulCieloTransparente: "rgba(179, 224, 242, 0.1)",
    naranjaClaroTransparente: "rgba(243, 210, 149, 0.2)",
    azulOscuroTransparente: "rgba(45, 93, 140, 0.1)",
    backgroundPrimary: "#FFFFFF",
    backgroundSecondary: "#F8F9FA",
    backgroundApp: "rgba(179, 224, 242, 0.05)",
  },
  dark: {
    azulOscuro: "#6BB6FF",
    azulClaro: "#B3D9FF",
    naranjaClaro: "#FFE082",
    azulCielo: "#81D4FA",
    blanco: "#1E1E1E",
    azulOscuroPressed: "#5AA3E8",
    azulClaroPressed: "#A0CBEF",
    success: "#6BB6FF",
    error: "#FFE082",
    warning: "#FFE082",
    grisDeshabilitado: "#757575",
    azulCieloTransparente: "rgba(129, 212, 250, 0.1)",
    naranjaClaroTransparente: "rgba(255, 224, 130, 0.15)",
    azulOscuroTransparente: "rgba(107, 182, 255, 0.1)",
    backgroundPrimary: "#2D2D2D",
    backgroundSecondary: "#1E1E1E",
    backgroundApp: "#121212",
  },
};

// Hook para usar los colores del tema actual
export const useAppColors = () => {
  // Este hook ahora será reemplazado por useTheme() en los componentes
  // pero lo mantenemos para compatibilidad
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const { colors } = useTheme();
    return colors;
  } catch {
    // Fallback si el contexto no está disponible
    return ApilaSuenosColors.light;
  }
};

export const useCardStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    baseCard: {
      backgroundColor: colors.backgroundPrimary,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginHorizontal: Spacing.md,
      marginVertical: Spacing.sm,
      borderWidth: 1,
      borderColor: colors.azulCieloTransparente,
      shadowColor: colors.azulOscuro,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      zIndex: 1,
      minHeight: 120,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: Spacing.md,
      paddingBottom: Spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.azulCielo,
      minHeight: 40,
    },
    cardHeaderCentered: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: Spacing.md,
      paddingBottom: Spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.azulCielo,
      minHeight: 40,
    },
  });
};

export const useButtonStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    rectangularButton: {
      backgroundColor: colors.azulOscuro,
      borderRadius: BorderRadius.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: 48,
    },
    imageButton: {
      // Estilo específico para botones con imagen
    },
    buttonText: {
      color: colors.blanco,
      fontSize: Typography.button.fontSize,
      fontWeight: Typography.button.fontWeight,
      textAlign: 'center',
    },
  });
};

export const useBadgeStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    statusBadgeContainer: {
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing.xs,
      borderRadius: BorderRadius.sm,
      justifyContent: 'center',
      alignItems: 'center',
    },
    statusBadgeText: {
      ...Typography.label,
      color: colors.blanco,
    },
  });
};

export const useTextStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    // Títulos principales de pantalla - H1 (32px)
    mainTitle: {
      ...Typography.h1,
      color: colors.azulOscuro,
      textAlign: 'center',
      marginBottom: Spacing.xs,
    },
    // Subtítulos de pantalla - H3 (20px)
    standardSubtitle: {
      ...Typography.h3,
      color: colors.azulOscuro,
      marginBottom: Spacing.sm,
      textAlign: 'center',
      opacity: 0.8,
    },
    // Títulos de cards - H2 (24px)
    cardTitle: {
      ...Typography.h2,
      color: colors.azulOscuro,
      marginLeft: Spacing.sm,
    },
    cardTitleCentered: {
      ...Typography.h2,
      color: colors.azulOscuro,
      textAlign: 'center',
      marginLeft: Spacing.sm,
    },
    // Labels e información
    infoLabel: {
      ...Typography.label,
      color: colors.azulOscuro,
      marginBottom: Spacing.xs,
    },
    infoValue: {
      ...Typography.body,
      color: colors.azulClaro,
    },
  });
};

export const useLayoutStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundApp,
    },
    scrollContainer: {
      padding: Spacing.md,
    },
  });
};

export const useNavigationStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    tabBarStyle: {
      height: 90,
      paddingBottom: Spacing.md,
      paddingTop: Spacing.sm,
      marginHorizontal: Spacing.md,
      marginBottom: Spacing.sm,
      borderRadius: BorderRadius.xl,
      backgroundColor: colors.backgroundPrimary,
      shadowColor: colors.azulOscuro,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      borderTopWidth: 0,
      maxWidth: 600,
      alignSelf: 'center',
      width: '100%',
    },
    tabBarLabelStyle: {
      fontSize: 10,
      fontWeight: '600',
      textAlign: 'center',
      marginTop: 4,
    },
    tabBarItemStyle: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 6,
      borderRadius: BorderRadius.md,
      marginHorizontal: 2,
      gap: 4,
    },
    iconContainer: {
      width: 36,
      height: 36,
      borderRadius: 8,
      borderWidth: 1.5,
      backgroundColor: colors.azulCieloTransparente,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};

export const useHeaderStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return {
    headerStyle: {
      backgroundColor: colors.backgroundPrimary,
      shadowColor: colors.azulOscuro,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    headerTitleStyle: {
      color: colors.azulOscuro,
      fontSize: Typography.h2.fontSize,
      fontWeight: Typography.h2.fontWeight,
    },
    headerTintColor: colors.azulOscuro,
  };
};

export const useGlobalStyles = () => {
  let colors;
  try {
    const { useTheme } = require('@/contexts/theme-context');
    const theme = useTheme();
    colors = theme.colors;
  } catch {
    colors = ApilaSuenosColors.light;
  }
  
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.backgroundApp,
    },
    screenContainer: {
      flex: 1,
      backgroundColor: colors.backgroundApp,
    },
    modalBackground: {
      backgroundColor: colors.backgroundPrimary,
    },
    overlayBackground: {
      backgroundColor: colors.azulOscuroTransparente,
    },
  });
};
