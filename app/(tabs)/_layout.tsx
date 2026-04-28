import { Tabs } from 'expo-router';
import { Calendar, CheckCircle2, Target, Timer } from 'lucide-react-native';
import React from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export default function TabLayout() {
  const insets = useSafeAreaInsets();

  const baseHeight = Platform.OS === 'ios' ? 60 : 60; // base height of tab bar

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: '#475569',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#030712',
          borderTopWidth: 1,
          borderTopColor: '#1e293b',

          // DYNAMIC HEIGHT: add safe area inset for all platforms
          height: baseHeight + insets.bottom,

          // Padding ensures icons aren't on the very edge
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 8,

          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontFamily: 'SpaceMono',
          fontSize: 10,
          fontWeight: 'bold',
          letterSpacing: 1,
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'LOG',
          tabBarIcon: ({ color }) => <CheckCircle2 size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="timer"
        options={{
          title: 'SYNC',
          tabBarIcon: ({ color }) => <Timer size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="tracker"
        options={{
          title: 'ARCHIVE',
          tabBarIcon: ({ color }) => <Calendar size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="goals"
        options={{
          title: 'CORE',
          tabBarIcon: ({ color }) => <Target size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
