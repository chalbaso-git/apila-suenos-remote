# 🛏️ ApilaSueños - Control de Cama Motorizada

Una aplicación móvil moderna para controlar camas motorizadas vía Bluetooth HC-06, desarrollada con **React Native** y **Expo** para proyecto de tesis.

![Expo](https://img.shields.io/badge/Expo-54.0.9-000020?style=for-the-badge&logo=expo)
![React Native](https://img.shields.io/badge/React_Native-0.81.4-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-007ACC?style=for-the-badge&logo=typescript)

## ✨ Características

### �️ **Control de Cama Motorizada**
- ✅ Botón SUBIR CAMA (Comando '1' → Pin 7 Arduino)
- ✅ Botón BAJAR CAMA (Comando '0' → Pin 8 Arduino)
- ✅ Comandos personalizados de emergencia y estado
- ✅ Integración específica con Arduino HC-06

### 🔗 **Gestión Bluetooth HC-06**
- ✅ Escaneo automático de dispositivos HC-06
- ✅ Conexión/desconexión inteligente
- ✅ Auto-reconexión al último dispositivo
- ✅ Persistencia de camas registradas
- ✅ Monitoreo de estado de conexión
- ✅ Diagnóstico completo de Bluetooth

### 🎨 **Interfaz ApilaSueños**
- ✅ Diseño específico para control de camas
- ✅ Logo e identidad visual de ApilaSueños
- ✅ Indicadores de conexión real HC-06
- ✅ Feedback visual y háptico en controles
- ✅ Sección de camas registradas
- ✅ **Sistema de temas completo (Claro/Oscuro)**
- ✅ **Context API para manejo de estado de temas**
- ✅ **ScreenContainer para navegación limpia**
- ✅ **Transiciones suaves entre pestañas**

## 🏗️ Arquitectura

### **Stack Tecnológico**
```
📦 Frontend
├── React Native 0.81.4
├── Expo SDK 54.0.9
├── TypeScript 5.9.2
├── Expo Router 6.0.7 (Navegación)
└── React Native Reanimated 4.1.0

🔧 Estado y Datos
├── Zustand (Estado Global)
├── Expo Secure Store (Persistencia)
└── React Native Bluetooth Serial

🎨 UI/UX
├── Expo Symbols (Iconos Nativos)
├── Haptic Feedback
├── Temas Adaptativos (Claro/Oscuro)
├── Context API para Estado de Temas
├── ScreenContainer para Navegación Limpia
└── Transiciones Suaves entre Pestañas
```

### **Estructura del Proyecto**
```
bluetooth-remote-app/
├── app/                    # Pantallas (Expo Router)
│   ├── (tabs)/
│   │   ├── index.tsx      # Pantalla de Control
│   │   ├── settings.tsx   # Configuraciones y Temas
│   │   ├── explore.tsx    # Gestión de Dispositivos
│   │   └── diagnostic.tsx # Diagnóstico del Sistema
│   └── _layout.tsx        # Layout Principal con Temas
├── components/            # Componentes Reutilizables
│   ├── remote-control-button.tsx
│   ├── remote-control-panel.tsx
│   ├── bluetooth-device-list.tsx
│   ├── screen-container.tsx  # Container para navegación limpia
│   ├── themed-text.tsx      # Componentes con soporte de temas
│   ├── themed-view.tsx
│   └── ui/                # Componentes Base
├── contexts/              # Contextos de React
│   └── theme-context.tsx  # Context API para temas
├── hooks/                 # Custom Hooks
│   ├── use-theme-manager.ts
│   └── use-screen-styles.ts
├── services/              # Lógica de Negocio
│   └── bluetooth-service.ts
├── store/                 # Estado Global
│   └── bluetooth-store.ts
├── styles/                # Estilos y Temas
│   └── standard-styles.ts # Paleta de colores ApilaSueños
├── constants/             # Configuraciones
│   └── theme.ts
└── types/                 # Definiciones TypeScript
    └── react-native-bluetooth-serial.d.ts
```

## 🎨 Sistema de Temas

### **Características del Sistema de Temas**
- ✅ **Modo Claro y Oscuro** completamente implementado
- ✅ **Context API** para manejo global del estado de temas
- ✅ **Paleta de colores ApilaSueños** personalizada
- ✅ **Persistencia** de preferencias del usuario
- ✅ **Componentes temáticos** (ThemedView, ThemedText)
- ✅ **ScreenContainer** para navegación sin sangrado de contenido
- ✅ **Transiciones instantáneas** sin necesidad de recargar

### **Implementación Técnica**
```typescript
// Context API para temas globales
export function ThemeProvider({ children }: ThemeProviderProps) {
  const { themeMode, colorScheme, updateThemeMode } = useThemeManager();
  const colors = ApilaSuenosColors[colorScheme];
  // ...
}

// ScreenContainer para navegación limpia
export function ScreenContainer({ children }: ScreenContainerProps) {
  const { colors, colorScheme } = useTheme();
  const solidBackgroundColor = colorScheme === 'dark' 
    ? colors.backgroundPrimary 
    : colors.blanco;
  // ...
}
```

### **Paleta de Colores ApilaSueños**
| Elemento | Modo Claro | Modo Oscuro |
|----------|------------|-------------|
| **Fondo Principal** | `#FFFFFF` | `#2D2D2D` |
| **Fondo Secundario** | `#F8F9FA` | `#1E1E1E` |
| **Azul Corporativo** | `#2D5D8C` | `#6BB6FF` |
| **Azul Claro** | `#85B6D4` | `#B3D9FF` |
| **Naranja Acento** | `#F3D295` | `#FFE082` |
| **Azul Cielo** | `#B3E0F2` | `#81D4FA` |

## 🚀 Comenzar

### **Prerrequisitos**
- Node.js 18+
- Expo CLI
- Dispositivo Android/iOS con Bluetooth

### **Instalación**
```bash
# Clonar e instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start

# Ejecutar en Android
npm run android

# Ejecutar en iOS  
npm run ios

# Ejecutar en Web (funcionalidad limitada)
npm run web
```

### **Desarrollo**
```bash
# Linter
npm run lint

# Reset proyecto (limpio)
npm run reset-project
```

## 📱 Uso de la Aplicación

### **1. Pantalla de Control**
- **Panel principal** con botones de control remoto
- **Estado de conexión** del dispositivo actual
- **Comandos personalizados** para enviar códigos específicos

### **2. Pantalla de Dispositivos**
- **Escaneo** de dispositivos Bluetooth cercanos
- **Lista** de dispositivos disponibles y emparejados
- **Gestión** de conexiones (conectar/desconectar/desemparejar)

### **Comandos Predefinidos**
| Comando | Código | Descripción |
|---------|--------|-------------|
| **POWER** | `PWR` | Encender/Apagar |
| **VOLUME_UP** | `VOL+` | Subir Volumen |
| **VOLUME_DOWN** | `VOL-` | Bajar Volumen |
| **PLAY_PAUSE** | `PLAY` | Reproducir/Pausar |
| **NEXT** | `NEXT` | Siguiente Pista |
| **PREVIOUS** | `PREV` | Pista Anterior |
| **MUTE** | `MUTE` | Silenciar |

## 🔧 Configuración

### **Permisos Android**
La app solicita automáticamente:
- `BLUETOOTH_SCAN` (Android 12+)
- `BLUETOOTH_CONNECT` (Android 12+)
- `ACCESS_FINE_LOCATION`

### **Compatibilidad iOS**
- Permisos de Bluetooth automáticos
- Feedback háptico nativo
- SF Symbols para iconos

## 🛠️ Desarrollo Avanzado

### **Agregar Comandos Personalizados**
```typescript
// services/bluetooth-service.ts
export const CUSTOM_COMMANDS: BluetoothCommand[] = [
  { type: 'CUSTOM', command: 'MENU', description: 'Abrir Menú' },
  { type: 'CUSTOM', command: 'HOME', description: 'Inicio' },
  // ... más comandos
];
```

### **Modificar Estado Global**
```typescript
// store/bluetooth-store.ts
const useBluetoothStore = create<BluetoothState>((set, get) => ({
  // Agregar nuevos estados aquí
}));
```

### **Componentes Personalizados**
```typescript
// components/custom-button.tsx
import { RemoteControlButton } from '@/components/remote-control-button';

export function CustomButton() {
  return (
    <RemoteControlButton
      onPress={() => handleCustomAction()}
      icon="star"
      label="Favorito"
      size="large"
    />
  );
}
```

## 📊 Estado del Proyecto

### **✅ Implementado**
- [x] Arquitectura base con Expo Router
- [x] Sistema de estado global (Zustand)
- [x] Servicio Bluetooth completo
- [x] Componentes de UI personalizados
- [x] Persistencia de dispositivos
- [x] Temas claro/oscuro
- [x] Permisos automáticos
- [x] Auto-reconexión

### **🔄 En Desarrollo**
- [ ] Perfiles de dispositivos personalizados
- [ ] Macros de comandos
- [ ] Interfaz de configuración avanzada
- [ ] Sincronización en la nube

### **🎯 Futuras Mejoras**
- [ ] Soporte para múltiples protocolos (WiFi, IR)
- [ ] Widgets para pantalla de inicio
- [ ] Control por voz
- [ ] API REST para integración

## 🤝 Contribuir

1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- **Expo Team** - Por el increíble framework
- **React Native Community** - Por las librerías de Bluetooth
- **Zustand** - Por el manejo de estado simple y efectivo

---

**¡Tu dispositivo Bluetooth, ahora en tus manos! 📱🎮**
