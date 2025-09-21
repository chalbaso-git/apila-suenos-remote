# 🛏️ Control de Cama Bluetooth

Una aplicación móvil especializada para controlar camas con motor eléctrico mediante conexión Bluetooth. Desarrollada con **React Native** y **Expo**.

## ✨ Características

- 🔗 **Conexión Bluetooth HC-06**: Conecta con el motor de tu cama de forma inalámbrica
- ⬆️ **Subir Cama**: Eleva la cama a la posición deseada con comando '1'
- ⬇️ **Bajar Cama**: Desciende la cama de forma controlada con comando '0'
- 🔧 **Comandos Personalizados**: Envía comandos específicos al motor
- 💾 **Memoria de Dispositivos**: Recuerda el motor HC-06 conectado anteriormente
- 🎨 **Sistema de Temas**: Modo claro y oscuro completamente implementado
- 🛡️ **Navegación Limpia**: ScreenContainer elimina sangrado de contenido
- ⚡ **Performance Optimizada**: Context API con transiciones instantáneas
- ⚠️ **Seguridad**: Advertencias y controles de seguridad integrados

## 🚀 Tecnología

- **React Native 0.81.4** - Framework móvil multiplataforma
- **Expo SDK 54** - Plataforma de desarrollo rápido
- **TypeScript** - Tipado estático para mayor confiabilidad
- **Zustand** - Gestión de estado ligera y eficiente
- **Expo Router** - Navegación moderna por archivos
- **Context API** - Manejo global del estado de temas
- **Custom Hooks** - useTheme, useThemeManager para lógica reutilizable
- **ScreenContainer** - Componente para navegación sin sangrado de contenido
- **Expo Secure Store** - Persistencia segura de preferencias de usuario

## 📱 Funcionalidad

### Control Principal
- **🔴 Botón SUBIR CAMA**: Comando `'1'` → Pin 7 Arduino - Eleva la cama gradualmente
- **🔵 Botón BAJAR CAMA**: Comando `'0'` → Pin 8 Arduino - Desciende la cama de forma controlada
- **Estado de Conexión**: Muestra si el motor HC-06 está conectado
- **Comandos Personalizados**: Campo para enviar comandos específicos al Arduino
- **Temas Dinámicos**: Cambio instantáneo entre modo claro y oscuro
- **Navegación Fluida**: Transiciones limpias sin sangrado de contenido

### Gestión de Motor HC-06
- **Escaneo Automático**: Busca dispositivos HC-06 disponibles
- **Conexión Rápida**: Conecta con el último dispositivo HC-06 usado
- **Estado del Bluetooth**: Verificación de conectividad HC-06
- **Indicadores Visuales**: Muestra el estado de la conexión en tiempo real
- **Diagnóstico Completo**: Información detallada del sistema Bluetooth
- **Auto-reconexión**: Se reconecta automáticamente al dispositivo conocido

## 🎨 Sistema de Temas y UI

### Temas Dinámicos
- **🌞 Modo Claro**: Interfaz brillante y limpia para uso diurno
- **🌙 Modo Oscuro**: Interfaz oscura que reduce fatiga visual nocturna
- **⚡ Cambio Instantáneo**: Sin recargas, transiciones suaves
- **💾 Persistencia**: Recuerda tu preferencia de tema
- **🔄 Sincronización**: Todos los componentes se actualizan automáticamente

### Navegación Mejorada
- **🛡️ ScreenContainer**: Elimina sangrado de contenido entre pestañas
- **🎯 Fondos Sólidos**: Colores completamente opacos para máxima limpieza
- **📱 Responsive**: Adaptable a diferentes tamaños de pantalla
- **⚡ Performance**: Optimizado con Context API y useMemo

### Paleta ApilaSueños
| Modo | Fondo Principal | Azul Corporativo | Naranja Acento |
|------|----------------|------------------|----------------|
| **Claro** | `#FFFFFF` | `#2D5D8C` | `#F3D295` |
| **Oscuro** | `#2D2D2D` | `#6BB6FF` | `#FFE082` |

## 🔧 Configuración

### Instalación Rápida

```bash
# Instalar dependencias
npm install

# Iniciar aplicación
npm start
```

### Uso en Dispositivo Móvil

1. **Instala Expo Go** desde tu tienda de aplicaciones
2. **Escanea el código QR** que aparece al ejecutar `npm start`
3. **La app se cargará** automáticamente en tu dispositivo

## 🛏️ Compatibilidad con Motores

### Comandos Soportados
- `UP` - Subir/elevar cama
- `DOWN` - Bajar/descender cama
- Comandos personalizados según el fabricante del motor

### Motores Compatibles
La aplicación está diseñada para trabajar con motores de cama que soporten:
- **Comunicación Bluetooth Classic** (no BLE)
- **Protocolo de comandos de texto simple**
- **Respuesta a comandos UP/DOWN estándar**

## 🔄 Modo de Desarrollo

### Implementación Mock Actual
✅ **Interfaz completa funcional**  
✅ **Simulación de dispositivos de prueba**  
✅ **Comandos mostrados en consola para debugging**  
⚠️ **Bluetooth real requiere build nativo**

### Transición a Producción

Para usar con un motor real:

1. **Crear Development Build**:
```bash
expo install expo-dev-client
eas build --platform android --profile development
```

2. **Instalar librerías nativas**:
```bash
npm install react-native-bluetooth-serial
```

3. **Activar Bluetooth real**:
```typescript
// En services/bluetooth-interface.ts
export const USE_MOCK_BLUETOOTH = false;
```

## 🎛️ Controles de la Aplicación

### Pantalla Principal - "Control Cama"
- **Estado de Conexión**: Indica si el motor está conectado
- **Botón SUBIR CAMA**: Control principal para elevar (verde)
- **Botón BAJAR CAMA**: Control principal para descender (rojo)
- **Comandos Personalizados**: Campo de texto para comandos específicos
- **Advertencias de Seguridad**: Recordatorios importantes

### Pantalla Secundaria - "Motor"
- **Estado del Bluetooth**: Verificación de conectividad
- **Motor Conectado**: Información del dispositivo actual
- **Escanear Dispositivos**: Búsqueda de nuevos motores
- **Lista de Motores**: Dispositivos disponibles y emparejados

## ⚠️ Seguridad y Precauciones

### Antes de Usar
- ✅ Verifica que no haya obstáculos en el movimiento de la cama
- ✅ Asegúrate de que nadie esté cerca del mecanismo
- ✅ Prueba primero con movimientos cortos
- ✅ Mantén el control manual del motor accesible

### Durante el Uso
- 👀 **Supervisa constantemente** el movimiento de la cama
- 🛑 **Para inmediatamente** si detectas algún problema
- 📱 **Mantén la app abierta** durante el movimiento
- 🔌 **Ten acceso** al corte de energía de emergencia

### En Caso de Emergencia
- 🔴 **Desconecta la alimentación** eléctrica del motor
- 📱 **Cierra la aplicación** y desconecta Bluetooth
- 🔧 **Usa controles manuales** si están disponibles

## 🔧 Solución de Problemas

### Problemas de Conexión
- **No encuentra el motor**: Verifica que el Bluetooth esté habilitado en ambos dispositivos
- **Conexión perdida**: Reinicia la aplicación y reintenta la conexión
- **Comandos no responden**: Verifica la compatibilidad del protocolo del motor

### Problemas de la Aplicación
- **App se cierra**: Reinicia la aplicación desde Expo Go
- **Botones no responden**: Verifica que hay un motor conectado
- **Comandos en consola**: Modo de desarrollo activo, normal en pruebas

## 📋 Comandos Específicos

### Comandos Básicos
```
UP        - Subir cama
DOWN      - Bajar cama
STOP      - Parar movimiento (si soportado)
```

### Comandos Avanzados (según motor)
```
UP5       - Subir 5 unidades
DOWN3     - Bajar 3 unidades
PRESET1   - Posición predefinida 1
PRESET2   - Posición predefinida 2
```

## 📞 Soporte Técnico

### Información del Sistema
- **Versión**: 1.0.0
- **Plataforma**: React Native + Expo
- **Compatibilidad**: Android 6+ / iOS 12+

### Contacto
Si tienes problemas con la aplicación o necesitas soporte para la integración con tu motor específico, puedes:

- 📧 Contactar soporte técnico
- 📖 Consultar la documentación del motor
- 🔧 Verificar la compatibilidad Bluetooth del dispositivo

---

**⚠️ IMPORTANTE**: Esta aplicación está diseñada para ser usada con precaución y bajo supervisión. El usuario es responsable del uso seguro del motor de la cama.