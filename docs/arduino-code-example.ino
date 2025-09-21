/*
  ApilaSueños - Código Arduino para Control de Cama Motorizada
  Proyecto de Tesis - Control por Bluetooth HC-06
  Compatible con app ApilaSueños (comandos '1' y '0')
  
  Hardware requerido:
  - Arduino Uno/Nano/Pro Mini
  - Módulo Bluetooth HC-06
  - Driver de motor (L298N, L293D, o similar)
  - Motor DC o servomotor para el mecanismo de la cama
  
  Conexiones HC-06:
  - VCC -> 3.3V o 5V
  - GND -> GND
  - RX -> Pin 2 (SoftwareSerial TX)
  - TX -> Pin 3 (SoftwareSerial RX)
  
  Conexiones Driver Motor (ejemplo L298N):
  - IN1 -> Pin 7 (Control dirección motor A)
  - IN2 -> Pin 8 (Control dirección motor A)
  - IN3 -> Pin 9 (Control dirección motor B)
  - IN4 -> Pin 10 (Control dirección motor B)
  - ENA -> Pin 5 (PWM velocidad motor A) [Opcional]
  - ENB -> Pin 6 (PWM velocidad motor B) [Opcional]
*/

#include <SoftwareSerial.h>

// Configuración Bluetooth HC-06
SoftwareSerial bluetooth(2, 3); // RX, TX

// Pines del motor - CONFIGURACIÓN ESPECÍFICA PARA APILASUEÑOS
const int motorPin1 = 7;  // IN1 del driver - Control principal SUBIR
const int motorPin2 = 8;  // IN2 del driver - Control principal BAJAR  
const int motorPin3 = 9;  // IN3 del driver - Control secundario
const int motorPin4 = 10; // IN4 del driver - Control secundario
const int enableA = 5;    // ENA - PWM velocidad (opcional)
const int enableB = 6;    // ENB - PWM velocidad (opcional)

// Variables de control
bool motorRunning = false;
char lastCommand = 'S'; // S = Stop por defecto
unsigned long motorStartTime = 0;
const unsigned long MAX_MOTOR_TIME = 15000; // Máximo 15 segundos de operación continua
const int motorSpeed = 200; // Velocidad PWM (0-255)

// Configuración inicial
void setup() {
  // Inicializar comunicación serial
  Serial.begin(9600);
  bluetooth.begin(9600);
  
  // Configurar pines del motor como salidas
  pinMode(motorPin1, OUTPUT);
  pinMode(motorPin2, OUTPUT);
  pinMode(motorPin3, OUTPUT);
  pinMode(motorPin4, OUTPUT);
  pinMode(enableA, OUTPUT);
  pinMode(enableB, OUTPUT);
  
  // Configurar velocidad inicial
  analogWrite(enableA, motorSpeed);
  analogWrite(enableB, motorSpeed);
  
  // Detener motor al inicio
  stopMotor();
  
  Serial.println("=== ApilaSueños - Sistema de Cama Motorizada ===");
  Serial.println("Proyecto de Tesis - Control por Bluetooth HC-06");
  Serial.println("Compatible con app ApilaSueños");
  Serial.println("Comandos disponibles desde la app:");
  Serial.println("'1' = Subir cama (Pin 7 activo)");
  Serial.println("'0' = Bajar cama (Pin 8 activo)");
  Serial.println("Comandos de debugging:");
  Serial.println("'U' = Subir cama");
  Serial.println("'D' = Bajar cama");
  Serial.println("'S' = Detener motor");
  Serial.println("'?' = Estado del sistema");
  Serial.println("Sistema listo. Esperando comandos de ApilaSueños...");
}

// Bucle principal
void loop() {
  // Verificar comandos desde Bluetooth
  if (bluetooth.available()) {
    char command = bluetooth.read();
    processCommand(command);
  }
  
  // Verificar comandos desde Serial Monitor (para debugging)
  if (Serial.available()) {
    char command = Serial.read();
    processCommand(command);
  }
  
  // Seguridad: Detener motor después del tiempo máximo
  if (motorRunning && (millis() - motorStartTime > MAX_MOTOR_TIME)) {
    stopMotor();
    Serial.println("SEGURIDAD: Motor detenido por tiempo máximo");
    bluetooth.println("TIMEOUT");
  }
  
  delay(50); // Pequeña pausa para estabilidad
}

// Procesar comandos recibidos
void processCommand(char command) {
  Serial.print("Comando recibido: ");
  Serial.println(command);
  
  switch (command) {
    // COMANDOS DE APILASUEÑOS APP
    case '1': // Subir cama (comando de la app)
      moveMotorUp();
      lastCommand = '1';
      bluetooth.println("UP_OK");
      Serial.println("→ ApilaSueños: SUBIR CAMA activado");
      break;
      
    case '0': // Bajar cama (comando de la app)
      moveMotorDown();
      lastCommand = '0';
      bluetooth.println("DOWN_OK");
      Serial.println("→ ApilaSueños: BAJAR CAMA activado");
      break;
    
    // COMANDOS DE DEBUGGING (compatibilidad)
    case 'U':
    case 'u': // Subir cama (debugging)
      moveMotorUp();
      lastCommand = 'U';
      bluetooth.println("UP_OK");
      Serial.println("→ Debug: SUBIR CAMA activado");
      break;
      
    case 'D':
    case 'd': // Bajar cama (debugging)
      moveMotorDown();
      lastCommand = 'D';
      bluetooth.println("DOWN_OK");
      Serial.println("→ Debug: BAJAR CAMA activado");
      break;
      
    case 'S':
    case 's': // Detener motor
      stopMotor();
      lastCommand = 'S';
      bluetooth.println("STOP_OK");
      Serial.println("→ Motor DETENIDO");
      break;
      
    case '?': // Estado del sistema
      sendStatus();
      break;
      
    case '\n':
    case '\r':
      // Ignorar caracteres de nueva línea
      break;
      
    default:
      Serial.print("Comando no reconocido: ");
      Serial.println((int)command);
      bluetooth.println("ERROR");
      break;
  }
}

// Mover motor hacia arriba (subir cama)
void moveMotorUp() {
  Serial.println("🔼 ACCIÓN: Subiendo cama...");
  
  // CONFIGURACIÓN PARA L298N - SUBIR CAMA
  // Pin 7 (IN1) = HIGH, Pin 8 (IN2) = LOW → Motor A hacia adelante
  digitalWrite(motorPin1, HIGH);  // Pin 7 → Activo (como espera la app)
  digitalWrite(motorPin2, LOW);   // Pin 8 → Inactivo
  
  // Motor B de soporte (opcional, ajustar según tu configuración)
  digitalWrite(motorPin3, HIGH);  // Pin 9 → Activo
  digitalWrite(motorPin4, LOW);   // Pin 10 → Inactivo
  
  // Activar velocidad
  analogWrite(enableA, motorSpeed);
  analogWrite(enableB, motorSpeed);
  
  motorRunning = true;
  motorStartTime = millis();
  
  Serial.println("✅ Pin 7 ACTIVO - Pin 8 INACTIVO");
}

// Mover motor hacia abajo (bajar cama)
void moveMotorDown() {
  Serial.println("🔽 ACCIÓN: Bajando cama...");
  
  // CONFIGURACIÓN PARA L298N - BAJAR CAMA
  // Pin 7 (IN1) = LOW, Pin 8 (IN2) = HIGH → Motor A hacia atrás
  digitalWrite(motorPin1, LOW);   // Pin 7 → Inactivo
  digitalWrite(motorPin2, HIGH);  // Pin 8 → Activo (como espera la app)
  
  // Motor B de soporte (dirección opuesta)
  digitalWrite(motorPin3, LOW);   // Pin 9 → Inactivo
  digitalWrite(motorPin4, HIGH);  // Pin 10 → Activo
  
  // Activar velocidad
  analogWrite(enableA, motorSpeed);
  analogWrite(enableB, motorSpeed);
  
  motorRunning = true;
  motorStartTime = millis();
  
  Serial.println("✅ Pin 7 INACTIVO - Pin 8 ACTIVO");
}

// Detener motor
void stopMotor() {
  Serial.println("⏹️ ACCIÓN: Motor detenido");
  
  // Detener todos los pines del motor
  digitalWrite(motorPin1, LOW);  // Pin 7 → OFF
  digitalWrite(motorPin2, LOW);  // Pin 8 → OFF
  digitalWrite(motorPin3, LOW);  // Pin 9 → OFF
  digitalWrite(motorPin4, LOW);  // Pin 10 → OFF
  
  // Detener PWM
  analogWrite(enableA, 0);
  analogWrite(enableB, 0);
  
  motorRunning = false;
  motorStartTime = 0;
  
  Serial.println("🛑 Todos los pines desactivados");
}

// Enviar estado del sistema
void sendStatus() {
  Serial.println("=== ESTADO DEL SISTEMA ===");
  Serial.print("Motor en funcionamiento: ");
  Serial.println(motorRunning ? "SÍ" : "NO");
  Serial.print("Último comando: ");
  Serial.println(lastCommand);
  
  if (motorRunning) {
    unsigned long runTime = millis() - motorStartTime;
    Serial.print("Tiempo de funcionamiento: ");
    Serial.print(runTime);
    Serial.println(" ms");
  }
  
  // Enviar estado compacto por Bluetooth
  String status = "STATUS:";
  status += motorRunning ? "RUNNING:" : "STOPPED:";
  status += lastCommand;
  bluetooth.println(status);
}

/*
  NOTAS IMPORTANTES PARA EL PROYECTO DE TESIS:
  
  1. COMPATIBILIDAD CON APILASUEÑOS:
     ✅ La app envía '1' para SUBIR → Pin 7 se activa
     ✅ La app envía '0' para BAJAR → Pin 8 se activa
     ✅ Compatible con comandos 'U'/'D' para debugging
  
  2. CONFIGURACIÓN DE PINES (7, 8, 9, 10):
     - Pin 7 (IN1): Control principal SUBIR - se activa con '1'
     - Pin 8 (IN2): Control principal BAJAR - se activa con '0'
     - Pin 9 (IN3): Control secundario (motor B o soporte)
     - Pin 10 (IN4): Control secundario (motor B o soporte)
     - Pin 5 (ENA): PWM velocidad motor A (opcional)
     - Pin 6 (ENB): PWM velocidad motor B (opcional)
  
  3. CONFIGURACIÓN L298N RECOMENDADA:
     Arduino → L298N
     Pin 7   → IN1 (Motor A dirección)
     Pin 8   → IN2 (Motor A dirección)
     Pin 9   → IN3 (Motor B dirección)
     Pin 10  → IN4 (Motor B dirección)
     Pin 5   → ENA (Motor A velocidad)
     Pin 6   → ENB (Motor B velocidad)
  
  4. SEGURIDAD IMPLEMENTADA:
     ✅ Tiempo máximo de operación: 15 segundos
     ✅ Detención automática por seguridad
     ✅ Control de velocidad PWM
     ✅ Logs detallados para debugging
  
  5. TESTING:
     - Usa Serial Monitor para ver los logs
     - Prueba '1' y '0' desde ApilaSueños
     - Usa 'U', 'D', 'S', '?' para debugging manual
  
  6. MEJORAS SUGERIDAS PARA TU TESIS:
     - Agregar sensores de posición (encoders, finales de carrera)
     - Implementar control de aceleración/desaceleración
     - Agregar feedback de posición a la app
     - Sistema de calibración automática
     - Logs de uso para análisis estadístico
  
  7. SOLUCIÓN DE PROBLEMAS:
     - Si no se mueve: Verificar conexiones L298N y alimentación
     - Si va en dirección incorrecta: Intercambiar IN1 con IN2
     - Si es muy lento: Aumentar motorSpeed (máx 255)
     - Si vibra: Verificar que el motor sea compatible con PWM
  
  8. PROTOCOLO DE COMUNICACIÓN:
     ApilaSueños → Arduino: '1' o '0'
     Arduino → ApilaSueños: "UP_OK", "DOWN_OK", "STOP_OK"
     Error: "ERROR"
*/