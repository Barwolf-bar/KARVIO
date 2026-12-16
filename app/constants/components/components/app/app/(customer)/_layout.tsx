
import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const pink = '#ED62D5';

export default function CustomerLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: '#15151D',
        borderTopColor: '#39313F',
        height: 85,
        paddingTop: 9,
        paddingBottom: 22,
      },
      tabBarActiveTintColor: pink,
      tabBarInactiveTintColor: '#888',
      tabBarLabelStyle: { fontSize: 10 },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Start',
        tabBarIcon: ({ color, size }) =>
          <Ionicons name="home-outline" color={color} size={size} />,
      }} />
      <Tabs.Screen name="vehicles" options={{
        title: 'Fahrzeuge',
        tabBarIcon: ({ color, size }) =>
          <Ionicons name="car-outline" color={color} size={size} />,
      }} />
      <Tabs.Screen name="workshops" options={{
        title: 'Werkstätten',
        tabBarIcon: ({ color, size }) =>
          <Ionicons name="construct-outline" color={color} size={size} />,
      }} />
      <Tabs.Screen name="bookings" options={{
        title: 'Termine',
        tabBarIcon: ({ color, size }) =>
          <Ionicons name="calendar-outline" color={color} size={size} />,
      }} />
      <Tabs.Screen name="profile" options={{
        title: 'Profil',
        tabBarIcon: ({ color, size }) =>
          <Ionicons name="person-outline" color={color} size={size} />,
      }} />
    </Tabs>
  );
}
