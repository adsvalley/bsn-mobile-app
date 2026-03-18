import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import ProjectsScreen from './src/screens/ProjectsScreen';
import FormationScreen from './src/screens/FormationScreen';
import ContactScreen from './src/screens/ContactScreen';
import TabBarIcon from './src/components/TabBarIcon';
export const COLORS = {
  background: '#070B14',
  surface: '#0C1220',
  surfaceElevated: '#111827',
  card: '#161E30',
  accent: '#1E88E5',
  accentDark: '#1565C0',
  accentLight: '#42A5F5',
  accentDim: 'rgba(30, 136, 229, 0.15)',
  accentBorder: 'rgba(30, 136, 229, 0.35)',
  cta: '#FF6D00',
  ctaDim: 'rgba(255, 109, 0, 0.13)',
  text: '#EFF4FF',
  textSub: '#94A3B8',
  textMuted: '#4A5568',
  border: 'rgba(255, 255, 255, 0.07)',
  borderLight: 'rgba(255, 255, 255, 0.13)',
};

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: COLORS.surface,
              borderTopColor: COLORS.border,
              borderTopWidth: 1,
              height: 70,
              paddingBottom: 10,
              paddingTop: 8,
            },
            tabBarActiveTintColor: COLORS.accent,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: '600',
              letterSpacing: 0.5,
            },
          }}
        >
          <Tab.Screen
            name="Accueil"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <TabBarIcon name="home" color={color} focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Services"
            component={ServicesScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <TabBarIcon name="layers" color={color} focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Projets"
            component={ProjectsScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <TabBarIcon name="briefcase" color={color} focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Formations"
            component={FormationScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <TabBarIcon name="book-open" color={color} focused={focused} />
              ),
            }}
          />
          <Tab.Screen
            name="Contact"
            component={ContactScreen}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <TabBarIcon name="mail" color={color} focused={focused} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
