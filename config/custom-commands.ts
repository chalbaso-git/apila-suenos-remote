// Comandos específicos para ApilaSueños - Control de Cama Motorizada
// Solo comandos relacionados con el control de camas motorizadas via HC-06

import { BluetoothCommand } from '@/services/bluetooth-service';

// Comandos básicos para control de cama (ya definidos en bluetooth-service.ts)
export const BED_CONTROL_COMMANDS: BluetoothCommand[] = [
  { type: 'SUBIR_CAMA', command: '1', description: 'Subir/Elevar Cama (Pin 7)' },
  { type: 'BAJAR_CAMA', command: '0', description: 'Bajar/Descender Cama (Pin 8)' },
];

// Comandos adicionales para funciones avanzadas de cama (futuras expansiones)
export const ADVANCED_BED_COMMANDS: BluetoothCommand[] = [
  { type: 'CUSTOM', command: 'S', description: 'Detener Motor (Emergencia)' },
  { type: 'CUSTOM', command: '?', description: 'Estado del Sistema' },
  { type: 'CUSTOM', command: 'H', description: 'Posición de Cabecera' },
  { type: 'CUSTOM', command: 'F', description: 'Posición de Pies' },
  { type: 'CUSTOM', command: 'R', description: 'Reset/Posición Inicial' },
  { type: 'CUSTOM', command: 'M1', description: 'Memoria Posición 1' },
  { type: 'CUSTOM', command: 'M2', description: 'Memoria Posición 2' },
  { type: 'CUSTOM', command: 'M3', description: 'Memoria Posición 3' },
];

// Comandos de seguridad y emergencia
export const SAFETY_COMMANDS: BluetoothCommand[] = [
  { type: 'CUSTOM', command: 'STOP', description: 'Parada de Emergencia' },
  { type: 'CUSTOM', command: 'UNLOCK', description: 'Desbloquear Controles' },
  { type: 'CUSTOM', command: 'LOCK', description: 'Bloquear Controles' },
];

// Todos los comandos disponibles para camas
export const ALL_BED_COMMANDS: BluetoothCommand[] = [
  ...BED_CONTROL_COMMANDS,
  ...ADVANCED_BED_COMMANDS,
  ...SAFETY_COMMANDS,
];

// Función para obtener comandos por categoría
export function getBedCommandsByCategory(category: 'basic' | 'advanced' | 'safety' | 'all'): BluetoothCommand[] {
  switch (category) {
    case 'basic':
      return BED_CONTROL_COMMANDS;
    case 'advanced':
      return ADVANCED_BED_COMMANDS;
    case 'safety':
      return SAFETY_COMMANDS;
    case 'all':
    default:
      return ALL_BED_COMMANDS;
  }
}

// Función para buscar comandos de cama por descripción
export function searchBedCommands(query: string): BluetoothCommand[] {
  return ALL_BED_COMMANDS.filter(cmd => 
    cmd.description?.toLowerCase().includes(query.toLowerCase()) ||
    cmd.command.toLowerCase().includes(query.toLowerCase())
  );
}

// Validar si un comando es válido para camas
export function isValidBedCommand(command: string): boolean {
  return ALL_BED_COMMANDS.some(cmd => cmd.command === command);
}