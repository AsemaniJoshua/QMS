import { Ionicons } from '@expo/vector-icons';
import { Tabs, router } from 'expo-router';
import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import ChatButton from '@/components/ChatButton';

const CreateQueueButton = ({ onPress }: { onPress: () => void }) => (
    <TouchableOpacity
        onPress={onPress}
        className="bg-blue-600 w-16 h-16 rounded-full items-center justify-center -mt-8 shadow-lg"
    >
        <Ionicons name="add-outline" size={30} color="white" />
    </TouchableOpacity>
); 

export default function TabLayout() {
    return (
        <View style={{ flex: 1 }}>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#2563EB',
                    tabBarInactiveTintColor: '#6B7280',
                    tabBarStyle: {
                        backgroundColor: '#FFFFFF',
                        borderTopWidth: 1,
                        borderTopColor: '#E5E7EB',
                        height: 80, // Increased height to accommodate the raised button
                        paddingBottom: 5,
                    },
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '600',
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
                        tabBarButton: () => <CreateQueueButton onPress={() => router.push("/others/ServicesScreen")} />, // Hide the default icon
                    }}
                />
                <Tabs.Screen
                    name="notification"
                    options={{
                        title: 'Notifications',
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
            <ChatButton />
        </View>
    );
}