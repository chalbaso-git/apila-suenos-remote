import { Tabs } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { useTheme } from '@/contexts/theme-context';
import { useNavigationStyles } from '@/styles/standard-styles';

// Enhanced icon components with custom images
const HomeIcon = ({ color }: { color: string }) => {
  const navigationStyles = useNavigationStyles();
  return (
    <View style={[navigationStyles.iconContainer, { borderColor: color + '40' }]}>
      <Image 
        source={require('@/assets/images/home.png')} 
        style={styles.iconImage} 
        resizeMode="contain"
      />
    </View>
  );
};

const ConnectionIcon = ({ color }: { color: string }) => {
  const navigationStyles = useNavigationStyles();
  return (
    <View style={[navigationStyles.iconContainer, { borderColor: color + '40' }]}>
      <Image 
        source={require('@/assets/images/connection.png')} 
        style={styles.iconImage} 
        resizeMode="contain"
      />
    </View>
  );
};

const DiagnosisIcon = ({ color }: { color: string }) => {
  const navigationStyles = useNavigationStyles();
  return (
    <View style={[navigationStyles.iconContainer, { borderColor: color + '40' }]}>
      <Image 
        source={require('@/assets/images/diagnosis.png')} 
        style={styles.iconImage} 
        resizeMode="contain"
      />
    </View>
  );
};

const ConfigurationIcon = ({ color }: { color: string }) => {
  const navigationStyles = useNavigationStyles();
  return (
    <View style={[navigationStyles.iconContainer, { borderColor: color + '40' }]}>
      <Image 
        source={require('@/assets/images/configuration.png')} 
        style={styles.iconImage} 
        resizeMode="contain"
      />
    </View>
  );
};

export default function TabLayout() {
  const { colors } = useTheme();
  const navigationStyles = useNavigationStyles();
  
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.azulOscuro,
        tabBarInactiveTintColor: colors.azulClaro,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: navigationStyles.tabBarStyle,
        tabBarLabelStyle: navigationStyles.tabBarLabelStyle,
        tabBarItemStyle: navigationStyles.tabBarItemStyle,
        tabBarLabelPosition: 'below-icon',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'ApilaSueños',
          tabBarIcon: HomeIcon,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Conexión ',
          tabBarIcon: ConnectionIcon,
        }}
      />
      <Tabs.Screen
        name="diagnostic"
        options={{
          title: 'Diagnóstico',
          tabBarIcon: DiagnosisIcon,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Configuración',
          tabBarIcon: ConfigurationIcon,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconImage: {
    width: 24,
    height: 24,
  },
});
