import { USE_MOCK_BLUETOOTH } from '@/services/bluetooth-interface';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface MockIndicatorProps {
  readonly visible?: boolean;
}

export function MockIndicator({ visible = true }: MockIndicatorProps) {
  if (!USE_MOCK_BLUETOOTH || !visible) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        🔧 MODO DESARROLLO - Bluetooth Simulado
      </Text>
      <Text style={styles.subtext}>
        Los comandos se muestran en consola
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF3CD',
    borderColor: '#FFEAA7',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    margin: 16,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: '#856404',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtext: {
    fontSize: 12,
    color: '#856404',
    textAlign: 'center',
  },
});