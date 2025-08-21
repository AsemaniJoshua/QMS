import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import notificationsData from '@/data/notifications.json';

const NotificationScreen = () => {
    const [notifications, setNotifications] = useState(notificationsData);
    const router = useRouter();

    const getIconForNotification = (title: string) => {
        if (title.toLowerCase().includes('queue')) return 'people-outline';
        if (title.toLowerCase().includes('appointment')) return 'calendar-outline';
        if (title.toLowerCase().includes('payment')) return 'card-outline';
        return 'notifications-outline';
    }

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    };

    // type IconName = keyof typeof Ionicons.glyphMap;

    // const getIconForNotification = (title: string): IconName => {
    //     if (title.toLowerCase().includes('queue')) return 'people-outline';
    //     if (title.toLowerCase().includes('appointment')) return 'calendar-outline';
    //     if (title.toLowerCase().includes('payment')) return 'card-outline';
    //     return 'notifications-outline';
    // }

    // const handleMarkAllAsRead = () => {
    //     setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    // };

    const renderItem = ({ item }: { item: typeof notificationsData[0] }) => {
        // Only pass compatible params (exclude 'read' or convert to string)
        const { id, title, message, timestamp } = item;
        return (
            <TouchableOpacity onPress={() => router.push({ pathname: '/others/NotificationDetailsScreen', params: { id, title, message, timestamp } })}>
                <View className={`p-4 rounded-2xl mb-3 flex-row items-start ${!item.read ? 'bg-blue-50' : 'bg-white'}`}>
                    <View className={`w-10 h-10 rounded-full items-center justify-center mr-4 ${!item.read ? 'bg-blue-100' : 'bg-gray-100'}`}>
                        <Ionicons name={getIconForNotification(item.title)} size={22} color={!item.read ? '#2563EB' : '#6B7280'} />
                    </View>
                    <View className="flex-1">
                        <Text className={`font-bold text-base flex-1 ${!item.read ? 'text-gray-800' : 'text-gray-600'}`} numberOfLines={1}>
                            {item.title}
                        </Text>
                        <Text className={`text-sm ${!item.read ? 'text-gray-700' : 'text-gray-500'}`}>
                            {item.message}
                        </Text>
                        <Text className="text-xs text-gray-400 mt-1">{new Date(item.timestamp).toLocaleString()}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-1 p-6">
                {/* Header with Title and Clear Button */}
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-3xl font-bold text-gray-800">Notifications</Text>
                    <View className="flex-row">
                        <TouchableOpacity onPress={handleMarkAllAsRead} className="mr-4">
                            <Text className="text-blue-600 font-semibold">Mark All as Read</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setNotifications([])}>
                            <Text className="text-blue-600 font-semibold">Clear All</Text>
                        </TouchableOpacity>
                    </View>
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