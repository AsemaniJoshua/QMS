import { Ionicons } from '@expo/vector-icons';
import { useRouter, Router } from 'expo-router';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import profileData from '@/data/profile.json';

interface MenuItem {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    screen: Parameters<Router['push']>[0];
    color?: string;
}

const ProfileScreen = () => {
    const router = useRouter();

    const menuItems: MenuItem[] = [
        { title: 'Edit Profile', icon: 'person-outline', screen: '/others/EditProfileScreen' },
        { title: 'My Appointments', icon: 'calendar-outline', screen: '/(tabs)/booking' },
        { title: 'Settings', icon: 'settings-outline', screen: '/others/SettingsScreen' },
        { title: 'Help & Support', icon: 'help-circle-outline', screen: '/others/HelpSupportScreen' },
        { title: 'Logout', icon: 'log-out-outline', screen: '/auth', color: 'red-500' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView showsVerticalScrollIndicator={false}>
                <View className="p-6">
                    {/* Header */}
                    <View className="items-center mb-8">
                        <Image
                            source={{ uri: profileData.profile_picture }}
                            className="w-24 h-24 rounded-full mb-4"
                        />
                        <Text className="text-2xl font-bold text-gray-800">{profileData.full_name}</Text>
                        <Text className="text-base text-gray-500">{profileData.email}</Text>
                    </View>

                    {/* Menu */}
                    <View className="bg-white rounded-2xl shadow-sm">
                        {menuItems.map((item, index) => (
                            <TouchableOpacity
                                key={item.title}
                                onPress={() => router.push(item.screen)}
                                className={`flex-row items-center p-4 ${index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
                                <Ionicons name={item.icon} size={24} color={item.color || '#6B7280'} />
                                <Text className={`flex-1 ml-4 text-base ${item.color ? 'text-red-500' : 'text-gray-800'}`}>{item.title}</Text>
                                <Ionicons name="chevron-forward-outline" size={24} color="#9CA3AF" />
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProfileScreen;
