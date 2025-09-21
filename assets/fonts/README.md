# Fuentes ApilaSueños

Este directorio contiene las fuentes personalizadas para la aplicación ApilaSueños.

## Fuentes Utilizadas

### Nunito (Fuente Principal)
- **Uso**: Títulos, subtítulos, botones y elementos importantes
- **Estilo**: Sans-serif redondeada, moderna y amigable
- **Variantes necesarias**:
  - Nunito-Regular.ttf
  - Nunito-Medium.ttf
  - Nunito-SemiBold.ttf
  - Nunito-Bold.ttf

### Quicksand (Fuente Secundaria)
- **Uso**: Párrafos, texto general, etiquetas y descripções
- **Estilo**: Sans-serif geométrica, muy legible
- **Variantes necesarias**:
  - Quicksand-Regular.ttf
  - Quicksand-Medium.ttf
  - Quicksand-SemiBold.ttf
  - Quicksand-Bold.ttf

## Instalación

1. **Descargar las fuentes** desde [Google Fonts](https://fonts.google.com/):
   - [Nunito](https://fonts.google.com/specimen/Nunito)
   - [Quicksand](https://fonts.google.com/specimen/Quicksand)

2. **Colocar los archivos .ttf** en este directorio con los nombres exactos listados arriba.

3. **Instalar expo-font** (si no está instalado):
   ```bash
   npx expo install expo-font
   ```

4. **Las fuentes se cargarán automáticamente** usando la configuración en `config/fonts-config.ts`.

## Jerarquía Tipográfica

```
Títulos H1, H2     → Nunito Bold
Subtítulos H3, H4  → Nunito SemiBold  
Texto General      → Quicksand Regular
Botones            → Nunito SemiBold
Etiquetas/Badges   → Quicksand Medium
Navegación         → Quicksand Medium
```

## Uso en Componentes

Los estilos ya están configurados en `styles/standard-styles.ts` y pueden usarse directamente:

```tsx
import { TextStyles } from '@/styles/standard-styles';

<Text style={TextStyles.sectionTitle}>Título</Text>
<Text style={TextStyles.subtitle}>Subtítulo</Text>
<Text style={TextStyles.deviceName}>Texto general</Text>
```

## Estado Actual

⚠️ **Fuentes pendientes de instalación**

Para completar la implementación:
1. Descargar y colocar los archivos de fuente en este directorio
2. Verificar que los nombres coincidan exactamente
3. Reiniciar la aplicación para cargar las fuentes