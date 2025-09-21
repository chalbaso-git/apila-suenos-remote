/**
 * Paleta de colores moderna para ApilaSueños
 * Inspirada en tonos cálidos y relajantes para el descanso
 */

const tintColorLight = '#6366F1'; // Índigo vibrante
const tintColorDark = '#8B5CF6'; // Púrpura suave

export const Colors = {
  light: {
    text: '#2D3748', // Gris oscuro suave
    background: '#F7FAFC', // Blanco azulado muy suave
    tint: tintColorLight,
    icon: '#6B7280', // Gris medio
    tabIconDefault: '#9CA3AF', // Gris claro
    tabIconSelected: tintColorLight,
    
    // Colores específicos para ApilaSueños
    primary: '#6366F1', // Índigo principal
    primaryLight: '#8B5CF6', // Púrpura claro
    secondary: '#EC4899', // Rosa vibrante
    accent: '#F59E0B', // Ámbar dorado
    
    // Gradientes para botones
    upGradient: ['#10B981', '#059669'], // Verde esmeralda
    downGradient: ['#F59E0B', '#D97706'], // Ámbar a naranja
    
    // Fondos de tarjetas
    cardBackground: '#FFFFFF',
    cardBorder: '#E5E7EB',
    
    // Estados
    success: '#10B981', // Verde esmeralda
    warning: '#F59E0B', // Ámbar
    error: '#EF4444', // Rojo coral
    info: '#3B82F6', // Azul cielo
    
    // Sombras
    shadow: 'rgba(0, 0, 0, 0.1)',
    shadowDark: 'rgba(0, 0, 0, 0.15)',
  },
  dark: {
    text: '#F9FAFB', // Blanco suave
    background: '#111827', // Gris muy oscuro
    tint: tintColorDark,
    icon: '#9CA3AF', // Gris medio
    tabIconDefault: '#6B7280', // Gris oscuro
    tabIconSelected: tintColorDark,
    
    // Colores específicos para ApilaSueños
    primary: '#8B5CF6', // Púrpura principal
    primaryLight: '#A78BFA', // Púrpura claro
    secondary: '#F472B6', // Rosa claro
    accent: '#FBBF24', // Ámbar claro
    
    // Gradientes para botones
    upGradient: ['#059669', '#047857'], // Verde esmeralda oscuro
    downGradient: ['#D97706', '#B45309'], // Ámbar oscuro
    
    // Fondos de tarjetas
    cardBackground: '#1F2937',
    cardBorder: '#374151',
    
    // Estados
    success: '#059669', // Verde esmeralda oscuro
    warning: '#D97706', // Ámbar oscuro
    error: '#DC2626', // Rojo oscuro
    info: '#2563EB', // Azul oscuro
    
    // Sombras
    shadow: 'rgba(0, 0, 0, 0.3)',
    shadowDark: 'rgba(0, 0, 0, 0.4)',
  },
};

// Gradientes comunes
export const Gradients = {
  primary: ['#6366F1', '#8B5CF6'],
  secondary: ['#EC4899', '#F472B6'],
  success: ['#10B981', '#34D399'],
  warning: ['#F59E0B', '#FBBF24'],
  bedUp: ['#3B82F6', '#1D4ED8'], // Azul moderno para subir
  bedDown: ['#8B5CF6', '#7C3AED'], // Púrpura moderno para bajar
  background: ['#F7FAFC', '#EDF2F7'],
  backgroundDark: ['#111827', '#1F2937'],
};

// Tamaños y espaciados
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Radios de borde
export const BorderRadius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

// Sombras predefinidas
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
};

// Familias de fuentes estandarizadas
export const FontFamilies = {
  primary: 'Nunito', // Fuente principal para títulos y elementos importantes
  secondary: 'Quicksand', // Fuente secundaria para texto general
  system: 'System', // Fuente del sistema como fallback
};

// Tipografía estandarizada ApilaSueños
export const Typography = {
  // Títulos principales (H1, H2) - Nunito Bold
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 32,
  },
  
  // Subtítulos (H3, H4) - Nunito Semibold  
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 28,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 26,
  },
  
  // Párrafos y texto general - Quicksand Regular
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    fontFamily: FontFamilies.secondary,
    lineHeight: 24,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    fontFamily: FontFamilies.secondary,
    lineHeight: 26,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    fontFamily: FontFamilies.secondary,
    lineHeight: 20,
  },
  
  // Texto de apoyo y descripciones - Quicksand Regular
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    fontFamily: FontFamilies.secondary,
    lineHeight: 18,
  },
  
  // Botones y etiquetas - Nunito Semibold
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 20,
    textTransform: 'none' as const, // Puede ser 'uppercase' según preferencia
  },
  buttonSmall: {
    fontSize: 14,
    fontWeight: '600' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 18,
  },
  buttonLarge: {
    fontSize: 18,
    fontWeight: '600' as const,
    fontFamily: FontFamilies.primary,
    lineHeight: 22,
  },
  
  // Etiquetas y badges - Quicksand Medium
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    fontFamily: FontFamilies.secondary,
    lineHeight: 20,
  },
  
  // Texto de navegación y menús
  navigation: {
    fontSize: 12,
    fontWeight: '500' as const,
    fontFamily: FontFamilies.secondary,
    lineHeight: 16,
  },
};