import React from 'react';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { Home, Play, User, BarChart2, Compass } from 'lucide-react-native';
import { COLORS } from '@/constants';


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#F2F2F7',
          height: 85, // Taller tab bar for modern feel
          paddingTop: 10,
          elevation: 0, // Android shadow removal
          shadowOpacity: 0, // iOS shadow removal
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#C7C7CC',
        tabBarLabelStyle: {
          fontFamily: 'System',
          fontSize: 10,
          fontWeight: '600',
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home color={color} size={24} strokeWidth={2.5} />,
        }}
      />
      
      <Tabs.Screen
        name="activity/[id]"
        options={{
          href: null, // Hide from tab bar
        }}
      />

      <Tabs.Screen
        name="stats"
        options={{
          title: 'Statistiques',
          tabBarIcon: ({ color, size }) => <BarChart2 color={color} size={24} strokeWidth={2.5} />,
        }}
      />


      <Tabs.Screen
        name="record"
        options={{
          title: 'Record',
          tabBarIcon: ({ color }) => (
            <View 
              className="bg-primary rounded-full items-center justify-center -mt-4 shadow-sm" // "Floating" look
              style={{ width: 56, height: 56, shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 } }}
            >
               <Play color="#FFFFFF" size={24} fill="#FFFFFF" style={{ marginLeft: 4 }} /> 
            </View>
          ),
          tabBarLabel: () => null, // No label for the big button
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explorer',
          tabBarIcon: ({ color, size }) => <Compass color={color} size={24} strokeWidth={2.5} />,
        }}
      />

      <Tabs.Screen
        name="profile"

        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => <User color={color} size={24} strokeWidth={2.5} />,
        }}
      />
    </Tabs>
  );
}
