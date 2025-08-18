import { NOTIFICATIONS, Notification } from '@/data/mock';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const NotificationScreen = () => {
    const [notifications, setNotifications] = useState<Notification[]>(NOTIFICATIONS);

    const renderItem = ({ item }: { item: Notification }) => (
        <View className={`p-4 rounded-2xl mb-3 flex-row items-start ${item.read ? 'bg-white' : 'bg-blue-50'}`}>
            <View className={`w-10 h-10 rounded-full items-center justify-center mr-4 ${item.read ? 'bg-gray-100' : 'bg-blue-100'}`}>
                <Ionicons name={item.icon} size={22} color={item.read ? '#6B7280' : item.iconColor} />
            </View>
            <View className="flex-1">
                <View className="flex-row justify-between items-center mb-1">
                    <Text className={`font-bold text-base flex-1 ${item.read ? 'text-gray-600' : 'text-gray-800'}`} numberOfLines={1}>
                        {item.title}
                    </Text>
                    <Text className="text-xs text-gray-400 ml-2">{item.time}</Text>
                </View>
                <Text className={`text-sm ${item.read ? 'text-gray-500' : 'text-gray-700'}`}>
                    {item.message}
                </Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-1 p-6">
                {/* Header with Title and Clear Button */}
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-3xl font-bold text-gray-800">Notifications</Text>
                    <TouchableOpacity onPress={() => setNotifications([])}>
                        <Text className="text-blue-500 font-semibold">Clear All</Text>
                    </TouchableOpacity>
                </View>

                {/* Notifications List */}
                <FlatList
                    data={notifications}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={() => (
                        <View className="flex-1 justify-center items-center mt-20">
                            <Ionicons name="notifications-off-outline" size={60} color="#9CA3AF" />
                            <Text className="text-lg text-gray-400 mt-4">You're all caught up!</Text>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
};

export default NotificationScreen;