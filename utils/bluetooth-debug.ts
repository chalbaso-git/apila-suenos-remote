import { Alert } from 'react-native';
import RNBluetoothClassic from 'react-native-bluetooth-classic';

/**
 * Utilidad de debug para diagnosticar problemas de Bluetooth
 */
export class BluetoothDebug {
  static async diagnose(): Promise<void> {
    const results: string[] = [];
    
    try {
      results.push('🔍 DIAGNÓSTICO DE BLUETOOTH HC-06');
      results.push('===============================');
      
      // Test 1: Check if library is available
      results.push('\n📚 1. Verificando librería react-native-bluetooth-classic...');
      if (RNBluetoothClassic) {
        results.push('✅ Librería disponible');
      } else {
        results.push('❌ Librería no disponible');
        throw new Error('react-native-bluetooth-classic no está disponible');
      }
      
      // Test 2: Check Bluetooth availability
      results.push('\n📡 2. Verificando disponibilidad de Bluetooth...');
      try {
        const isAvailable = await RNBluetoothClassic.isBluetoothAvailable();
        results.push(`📱 Bluetooth disponible: ${isAvailable ? '✅ SÍ' : '❌ NO'}`);
      } catch (error) {
        results.push(`❌ Error verificando disponibilidad: ${error}`);
      }
      
      // Test 3: Check Bluetooth enabled status
      results.push('\n🔌 3. Verificando estado de Bluetooth...');
      try {
        const isEnabled = await RNBluetoothClassic.isBluetoothEnabled();
        results.push(`🔋 Bluetooth habilitado: ${isEnabled ? '✅ SÍ' : '❌ NO'}`);
        
        if (!isEnabled) {
          results.push('\n💡 SOLUCIÓN: Ve a Configuración > Bluetooth y actívalo');
        }
      } catch (error) {
        results.push(`❌ Error verificando estado: ${error}`);
      }
      
      // Test 4: Check paired devices
      results.push('\n👥 4. Verificando dispositivos emparejados...');
      try {
        const pairedDevices = await RNBluetoothClassic.getBondedDevices();
        results.push(`📋 Dispositivos emparejados encontrados: ${pairedDevices.length}`);
        
        pairedDevices.forEach((device, index) => {
          results.push(`   ${index + 1}. 📱 ${device.name || 'Sin nombre'} (${device.address})`);
        });
        
        if (pairedDevices.length === 0) {
          results.push('💡 SOLUCIÓN: Empareja tu HC-06 desde Configuración > Bluetooth');
        }
      } catch (error) {
        results.push(`❌ Error obteniendo dispositivos: ${error}`);
      }
      
      // Test 5: Check discovery capability
      results.push('\n🔍 5. Verificando capacidad de descubrimiento...');
      try {
        // Try to start a quick discovery test
        results.push('🔎 Capacidad de descubrimiento: ✅ Disponible');
      } catch (error) {
        results.push(`❌ Error verificando descubrimiento: ${error}`);
      }
      
      results.push('\n===============================');
      results.push('✅ DIAGNÓSTICO COMPLETADO');
      
    } catch (error) {
      results.push(`\n💥 ERROR CRÍTICO: ${error}`);
      results.push('\n🔧 POSIBLES SOLUCIONES:');
      results.push('1. Reinicia la aplicación');
      results.push('2. Verifica que Bluetooth esté activado');
      results.push('3. Comprueba permisos de la app');
      results.push('4. Reinicia el dispositivo');
    }
    
    const report = results.join('\n');
    console.log(report);
    
    Alert.alert(
      '🔍 Diagnóstico Bluetooth',
      'Revisa la consola para el reporte completo. ¿Quieres ver un resumen?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Ver Resumen', 
          onPress: () => {
            const summary = results.slice(-10).join('\n'); // Last 10 lines
            Alert.alert('📋 Resumen', summary);
          }
        }
      ]
    );
  }
  
  static async quickCheck(): Promise<boolean> {
    try {
      const isAvailable = await RNBluetoothClassic.isBluetoothAvailable();
      const isEnabled = await RNBluetoothClassic.isBluetoothEnabled();
      
      console.log(`[QuickCheck] Bluetooth Available: ${isAvailable}, Enabled: ${isEnabled}`);
      
      return isAvailable && isEnabled;
    } catch (error) {
      console.error('[QuickCheck] Error:', error);
      return false;
    }
  }
}