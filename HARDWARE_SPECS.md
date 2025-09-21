# 🔧 Especificaciones de Hardware - ApilaSueños

Documentación detallada del hardware utilizado en el sistema de control de cama motorizada ApilaSueños.

## 📋 Componentes Principales

### 🔵 **Módulo Bluetooth: HC-06**
- **Tipo:** Módulo Bluetooth 2.0/2.1
- **Protocolo:** SPP (Serial Port Profile)
- **Velocidad:** 9600 baudios por defecto
- **Alcance:** 10-15 metros
- **Voltaje:** 3.3V - 6V
- **Consumo:** ~30mA

#### **Configuración HC-06:**
```
Nombre por defecto: HC-06
PIN por defecto: 1234
Baudios: 9600
```

#### **Conexión Arduino - HC-06:**
```
HC-06 VCC  → Arduino 5V
HC-06 GND  → Arduino GND
HC-06 RXD  → Arduino Pin 2 (TX)
HC-06 TXD  → Arduino Pin 3 (RX)
```

### ⚙️ **Driver Motor: L293D**
- **Tipo:** Dual H-Bridge Motor Driver IC
- **Voltaje lógico:** 5V
- **Voltaje motor:** 4.5V - 36V
- **Corriente por canal:** 600mA (1.2A pico)
- **Canales:** 2 motores independientes

#### **Configuración L293D:**
```
L293D Pin 1 (Enable1)  → Arduino Pin 5
L293D Pin 2 (Input1)   → Arduino Pin 7  // Motor dirección 1
L293D Pin 7 (Input2)   → Arduino Pin 8  // Motor dirección 2
L293D Pin 9 (Enable2)  → Arduino Pin 6
L293D Pin 10 (Input3)  → Arduino Pin 9  // Motor 2 dirección 1
L293D Pin 15 (Input4)  → Arduino Pin 10 // Motor 2 dirección 2

L293D Pin 4, 5, 12, 13 → GND
L293D Pin 16 → 5V (Lógica)
L293D Pin 8 → 12V (Motor - fuente externa)
```

### 🔌 **Motor Paso a Paso**
- **Tipo:** Motor paso a paso bipolar
- **Voltaje:** 12V
- **Pasos por revolución:** 200 (1.8° por paso)
- **Control:** Via L293D con secuencia de pasos

## 📱 **Protocolo de Comunicación App ↔ Arduino**

### **Comandos de la App al Arduino (HC-06):**
| Comando | Función | Pin Arduino | Acción L293D |
|---------|---------|-------------|--------------|
| `'1'` | Subir cama | Pin 7 HIGH, Pin 8 LOW | Motor gira horario |
| `'0'` | Bajar cama | Pin 7 LOW, Pin 8 HIGH | Motor gira antihorario |

### **Secuencia de Control Motor Paso a Paso:**

#### **Comando '1' - Subir Cama:**
```arduino
// Activar dirección de subida
digitalWrite(7, HIGH);  // Input1 del L293D
digitalWrite(8, LOW);   // Input2 del L293D
digitalWrite(5, HIGH);  // Enable1 - activar motor

// Secuencia de pasos para motor paso a paso
for(int i = 0; i < pasos_deseados; i++) {
  // Implementar secuencia de pasos bipolar
  delay(velocidad_paso);
}

digitalWrite(5, LOW);   // Desactivar motor
```

#### **Comando '0' - Bajar Cama:**
```arduino
// Activar dirección de bajada
digitalWrite(7, LOW);   // Input1 del L293D
digitalWrite(8, HIGH);  // Input2 del L293D
digitalWrite(5, HIGH);  // Enable1 - activar motor

// Secuencia de pasos para motor paso a paso
for(int i = 0; i < pasos_deseados; i++) {
  // Implementar secuencia de pasos bipolar
  delay(velocidad_paso);
}

digitalWrite(5, LOW);   // Desactivar motor
```

## 🔧 **Código Arduino de Referencia**

### **Setup Básico:**
```arduino
#include <SoftwareSerial.h>

// Configuración HC-06
SoftwareSerial bluetooth(3, 2); // RX, TX

// Pines L293D para Motor 1
const int enable1 = 5;
const int input1 = 7;
const int input2 = 8;

// Variables del motor paso a paso
int pasosPorComando = 50;    // Pasos por comando
int velocidadPaso = 10;      // Delay entre pasos (ms)

void setup() {
  Serial.begin(9600);
  bluetooth.begin(9600);
  
  // Configurar pines como salida
  pinMode(enable1, OUTPUT);
  pinMode(input1, OUTPUT);
  pinMode(input2, OUTPUT);
  
  // Estado inicial - motor desactivado
  digitalWrite(enable1, LOW);
  digitalWrite(input1, LOW);
  digitalWrite(input2, LOW);
  
  Serial.println("ApilaSueños - Motor Controller Ready");
  bluetooth.println("READY");
}

void loop() {
  if (bluetooth.available()) {
    char comando = bluetooth.read();
    
    switch(comando) {
      case '1':
        subirCama();
        break;
      case '0':
        bajarCama();
        break;
      default:
        bluetooth.println("ERROR: Comando no reconocido");
        break;
    }
  }
}

void subirCama() {
  Serial.println("Comando: Subir cama");
  bluetooth.println("SUBIENDO");
  
  // Configurar dirección
  digitalWrite(input1, HIGH);
  digitalWrite(input2, LOW);
  
  // Ejecutar pasos
  ejecutarPasos(pasosPorComando);
  
  bluetooth.println("LISTO");
}

void bajarCama() {
  Serial.println("Comando: Bajar cama");
  bluetooth.println("BAJANDO");
  
  // Configurar dirección
  digitalWrite(input1, LOW);
  digitalWrite(input2, HIGH);
  
  // Ejecutar pasos
  ejecutarPasos(pasosPorComando);
  
  bluetooth.println("LISTO");
}

void ejecutarPasos(int numPasos) {
  digitalWrite(enable1, HIGH); // Activar motor
  
  for(int i = 0; i < numPasos; i++) {
    // Aquí implementar la secuencia de pasos específica
    // para tu motor paso a paso bipolar
    delay(velocidadPaso);
  }
  
  digitalWrite(enable1, LOW);  // Desactivar motor
}
```

## 🔍 **Diagnóstico y Troubleshooting**

### **Verificación HC-06:**
1. **Emparejamiento:** LED del HC-06 parpadea hasta emparejarse
2. **Conexión:** LED del HC-06 se mantiene encendido cuando está conectado
3. **Baudios:** Verificar que coincidan (9600 por defecto)

### **Verificación L293D:**
1. **Alimentación:** 5V en pin 16, 12V en pin 8
2. **Enable:** Pin 5 debe estar HIGH para activar motor
3. **Dirección:** Solo un Input (7 u 8) debe estar HIGH a la vez

### **Verificación Motor:**
1. **Conexiones:** Verificar bobinas del motor paso a paso
2. **Voltaje:** Confirmar que el motor recibe 12V
3. **Secuencia:** Implementar secuencia de pasos correcta

## 📊 **Especificaciones Técnicas Completas**

| Componente | Modelo | Voltaje | Corriente | Función |
|------------|--------|---------|-----------|---------|
| **Bluetooth** | HC-06 | 3.3-6V | 30mA | Comunicación inalámbrica |
| **Motor Driver** | L293D | 5V/12V | 600mA | Control de motor paso a paso |
| **Microcontrolador** | Arduino Uno | 5V | 20mA/pin | Procesamiento y control |
| **Motor** | Paso a Paso | 12V | 300-500mA | Actuador de movimiento |

## 🎯 **Consideraciones de Diseño**

### **Seguridad:**
- ✅ Límites de corriente con L293D
- ✅ Protección contra inversión de polaridad
- ✅ Timeouts en la aplicación móvil

### **Performance:**
- ✅ Comunicación a 9600 baudios (suficiente para comandos simples)
- ✅ Control preciso con motor paso a paso
- ✅ Feedback de estado via Bluetooth

### **Escalabilidad:**
- ✅ L293D permite control de 2 motores independientes
- ✅ Pines libres en Arduino para sensores adicionales
- ✅ Protocolo extensible para más comandos

---

**Hardware ApilaSueños - HC-06 + L293D + Motor Paso a Paso** 🔧⚙️