import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const NotificationDetailsScreen = () => {
    const router = useRouter();
    const { title, message, timestamp } = useLocalSearchParams();

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-1 p-6">
                <View className="flex-row items-center mb-6">
                    <TouchableOpacity onPress={() => router.back()} className="mr-4">
                        <Ionicons name="arrow-back-outline" size={24} color="#1F2937" />
                    </TouchableOpacity>
                    <Text className="text-2xl font-bold text-gray-800">Notification Details</Text>
                </View>

                <View className="bg-white p-6 rounded-2xl shadow-sm">
                    <Text className="text-xl font-bold text-gray-800 mb-4">{title}</Text>
                    <Text className="text-base text-gray-600 mb-6">{message}</Text>
                    <Text className="text-sm text-gray-400 self-end">{new Date(timestamp as string).toLocaleString()}</Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default NotificationDetailsScreen;
