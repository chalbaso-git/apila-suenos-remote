# 📱 Bluetooth Remote Control App

Una aplicación de control remoto Bluetooth desarrollada con **React Native** y **Expo**. Permite conectar y controlar dispositivos Bluetooth desde tu smartphone.

## ✨ Características

- 🔗 **Conexión Bluetooth**: Escanea y conecta dispositivos Bluetooth HC-06
- 🎮 **Control Remoto**: Controles predefinidos para control de cama motorizada
- 🔧 **Comandos Personalizados**: Envía comandos personalizados al Arduino
- 💾 **Persistencia**: Recuerda dispositivos emparejados y configuración
- 🎨 **UI Moderna**: Interfaz intuitiva con modo claro/oscuro completo
- 📱 **Multiplataforma**: Compatible con Android e iOS
- 🎨 **Sistema de Temas Avanzado**: Context API con transiciones instantáneas
- 🛡️ **Navegación Limpia**: ScreenContainer elimina sangrado de contenido
- ⚡ **Performance Optimizada**: Hooks personalizados y gestión eficiente de estado

## 🚀 Tecnologías

- **React Native 0.81.4** - Framework móvil
- **Expo SDK 54** - Plataforma de desarrollo
- **TypeScript** - Tipado estático
- **Zustand** - Gestión de estado global
- **Expo Router** - Navegación con file-based routing
- **React Native Reanimated** - Animaciones de alto rendimiento
- **Context API** - Manejo de estado de temas
- **Custom Hooks** - Lógica reutilizable (useTheme, useThemeManager)
- **Expo Secure Store** - Persistencia segura de configuraciones

## 🎨 Sistema de Temas

### Implementación Completa de Dark/Light Mode

La aplicación cuenta con un sistema de temas robusto y completo:

#### **Context API para Temas**
```typescript
// Uso del ThemeProvider
<ThemeProvider>
  <YourApp />
</ThemeProvider>

// Acceso al tema en componentes
const { colors, colorScheme, updateThemeMode } = useTheme();
```

#### **Características del Sistema de Temas:**
- ✅ **Modo Claro y Oscuro** completamente implementado
- ✅ **Persistencia** de preferencias del usuario
- ✅ **Transiciones instantáneas** sin recargas
- ✅ **ScreenContainer** para navegación limpia
- ✅ **Paleta ApilaSueños** personalizada
- ✅ **Componentes temáticos** (ThemedView, ThemedText)

#### **Arquitectura de Temas:**
```
contexts/
├── theme-context.tsx       # Context Provider principal
hooks/
├── use-theme-manager.ts   # Lógica de persistencia y estado
└── use-screen-styles.ts   # Estilos específicos por pantalla
components/
├── screen-container.tsx   # Container para navegación limpia
├── themed-view.tsx       # View con soporte de temas
└── themed-text.tsx      # Text con soporte de temas
styles/
└── standard-styles.ts   # Paleta de colores y hooks de estilos
```

### Solución de Navegación Limpia

El **ScreenContainer** elimina el problema de sangrado de contenido entre pestañas:

```typescript
// Cada pantalla se envuelve con ScreenContainer
export default function HomeScreen() {
  return (
    <ScreenContainer>
      {/* Contenido de la pantalla */}
    </ScreenContainer>
  );
}
```

**Beneficios:**
- 🛡️ **Sin sangrado** de contenido entre pestañas
- ⚡ **Transiciones suaves** y limpias
- 🎯 **Fondos sólidos** en ambos modos (claro/oscuro)
- 🔄 **Compatibilidad total** con el sistema de temas

## 📦 Instalación

### Prerrequisitos

- Node.js 18+
- npm o yarn
- Expo CLI
- Expo Go (para pruebas)

### Configuración

```bash
# Clonar el repositorio
git clone <repository-url>
cd bluetooth-remote-app

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start
```

### Uso con Expo Go

1. Instala **Expo Go** desde App Store o Google Play
2. Escanea el código QR que aparece en la terminal
3. La aplicación se cargará en tu dispositivo

## 🔧 Modo de Desarrollo

### Implementación Mock

Actualmente la aplicación funciona con una **implementación mock** del Bluetooth para desarrollo en Expo Go:

- ✅ **UI completa** - Todas las pantallas y componentes funcionan
- ✅ **Gestión de estado** - Store y navegación operativa
- ✅ **Dispositivos simulados** - Lista de dispositivos de prueba
- ✅ **Comandos simulados** - Comandos se muestran en consola
- ⚠️ **Sin Bluetooth real** - Requiere build nativo para funcionalidad completa

### Transición a Bluetooth Real

Para usar Bluetooth real necesitarás:

1. **Expo Development Build** o **React Native CLI**:
```bash
# Con Expo Development Build
npx create-expo-app --template
expo install expo-dev-client

# O migrar a React Native CLI
npx react-native init BluetoothRemoteApp
```

2. **Instalar dependencias nativas**:
```bash
npm install react-native-bluetooth-serial
# Configurar según plataforma (Android/iOS)
```

3. **Cambiar configuración**:
```typescript
// En services/bluetooth-interface.ts
export const USE_MOCK_BLUETOOTH = false;
```

## 📱 Estructura de la App

### Pantallas

1. **Home** (`/`) - Panel de control principal
   - Controles de TV/Audio predefinidos
   - Indicador de modo de desarrollo
   - Estado de conexión

2. **Dispositivos** (`/explore`) - Gestión de dispositivos
   - Lista de dispositivos emparejados
   - Escaneo de nuevos dispositivos
   - Estado del Bluetooth
   - Conexión/desconexión

### Componentes Principales

- **RemoteControlPanel** - Panel de botones de control
- **BluetoothDeviceList** - Lista de dispositivos disponibles
- **RemoteControlButton** - Botón de control personalizable
- **MockIndicator** - Indicador de modo de desarrollo

### Arquitectura de Estado

```typescript
// Zustand Store
interface BluetoothState {
  isBluetoothEnabled: boolean;
  connectedDevice: BluetoothDevice | null;
  pairedDevices: BluetoothDevice[];
  availableDevices: BluetoothDevice[];
  isScanning: boolean;
  lastConnectedDevice: string | null;
}
```

## 🎮 Comandos Disponibles

### Controles Predefinidos

- **🔴 Power** - Encender/Apagar
- **🔊 Vol+** - Subir volumen
- **🔉 Vol-** - Bajar volumen
- **▶️ Play/Pause** - Reproducir/Pausar
- **⏭️ Next** - Siguiente pista
- **⏮️ Previous** - Pista anterior
- **🔇 Mute** - Silenciar

### Comandos Personalizados

```typescript
// Ejemplo de comando personalizado
const customCommand: BluetoothCommand = {
  type: 'CUSTOM',
  command: 'INPUT_HDMI1',
  description: 'Cambiar a HDMI 1'
};
```

## 🔍 Testing y Debug

### Consola de Desarrollo

Los comandos mock se muestran en la consola:

```
[Mock] Connected to Control Remoto TV
[Mock] Sent command: PWR to Control Remoto TV
[Mock] Disconnected from Control Remoto TV
```

### Debugging

```bash
# Abrir debugger
npm start
# Presionar 'j' para abrir React Native Debugger
```

## 📋 Scripts Disponibles

```bash
npm start          # Iniciar desarrollo
npm run android    # Ejecutar en Android
npm run ios        # Ejecutar en iOS
npm run web        # Ejecutar en web
npm run lint       # Linter ESLint
npm run reset      # Resetear proyecto
```

## 🛠️ Configuración Avanzada

### ESLint

```javascript
// eslint.config.js
export default [
  ...
  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      'prefer-const': 'error',
      // ...
    }
  }
];
```

### TypeScript

```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "skipLibCheck": true,
    // ...
  }
}
```

## 🚀 Deployment

### Expo Build

```bash
# Build para Android
eas build --platform android

# Build para iOS
eas build --platform ios

# Build universal
eas build --platform all
```

### Play Store / App Store

1. Configura `app.json` con metadatos
2. Genera builds firmados con EAS
3. Sube a las tiendas correspondientes

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Soporte

Si encuentras problemas o tienes preguntas:

- 🐛 **Issues**: [GitHub Issues](https://github.com/usuario/bluetooth-remote-app/issues)
- 📧 **Email**: support@example.com
- 💬 **Discord**: [Servidor de Discord](https://discord.gg/example)

---

**¡Desarrollado con ❤️ usando React Native y Expo!**