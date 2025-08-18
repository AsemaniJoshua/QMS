import CreateQueueButton from '@/components/CreateQueueButton';
import { Ionicons } from '@expo/vector-icons';
import { router, Tabs } from 'expo-router';
import React from 'react';


export default function TabLayout() {
    return (
        
            <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#4B82F6',
                tabBarInactiveTintColor: '#6B7280',
                tabBarStyle: {
                    height: 80, // Increased height to accommodate the raised button
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 0,
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    marginBottom: 5,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="home-outline" size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="booking"
                options={{
                    title: 'Bookings',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="calendar-outline" size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="createQueue"
                options={{
                    title: '', // Empty title to hide the label
                    tabBarIcon: () => <CreateQueueButton onPress={() => router.push("/others/Services")} />, // Hide the default icon
                    // tabBarButton: () => (
                        
                    // ),
                }}
            />
            <Tabs.Screen
                name="notification"
                options={{
                    title: 'Notification',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="notifications-outline" size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="person-outline" size={24} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}