import { ACTIVE_QUEUES, PAST_QUEUES, QueueItem } from '@/data/mock';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BookingScreen = () => {
    const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

    const renderQueueItem = ({ item }: { item: QueueItem }) => (
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <View className="flex-row items-start">
                <View className="bg-blue-100 p-3 rounded-xl mr-4">
                    <Ionicons name={item.icon} size={24} color="#3B82F6" />
                </View>
                <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800">{item.service}</Text>
                    <Text className="text-sm text-gray-500 mb-3">{item.organization}</Text>
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                            <Ionicons name="time-outline" size={16} color="#6B7280" />
                            <Text className="ml-1 text-sm text-gray-600">{item.wait}</Text>
                        </View>
                        <View className="flex-row items-center">
                            <Ionicons name="people-outline" size={16} color="#6B7280" />
                            <Text className="ml-1 text-sm text-gray-600">{item.ahead}</Text>
                        </View>
                    </View>
                </View>
            </View>
            {item.ticketNumber && (
                <View className="mt-4 border-t border-gray-100 pt-3 items-center">
                    <Text className="text-gray-500">Your Ticket</Text>
                    <Text className="text-3xl font-bold text-blue-600">{item.ticketNumber}</Text>
                </View>
            )}
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-1 p-6">
                {/* Header */}
                <View className="flex-row items-center justify-between mb-6">
                    <Text className="text-3xl font-bold text-gray-800">My Bookings</Text>
                </View>

                {/* Tabs */}
                <View className="flex-row bg-gray-200 rounded-full p-1 mb-6">
                    <TouchableOpacity
                        className={`flex-1 p-2 rounded-full ${activeTab === 'active' ? 'bg-white shadow' : ''}`}
                        onPress={() => setActiveTab('active')}
                    >
                        <Text className={`text-center font-semibold ${activeTab === 'active' ? 'text-blue-600' : 'text-gray-600'}`}>Active</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className={`flex-1 p-2 rounded-full ${activeTab === 'history' ? 'bg-white shadow' : ''}`}
                        onPress={() => setActiveTab('history')}
                    >
                        <Text className={`text-center font-semibold ${activeTab === 'history' ? 'text-blue-600' : 'text-gray-600'}`}>History</Text>
                    </TouchableOpacity>
                </View>

                {/* List */}
                <FlatList
                    data={activeTab === 'active' ? ACTIVE_QUEUES : PAST_QUEUES}
                    renderItem={renderQueueItem}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={() => (
                        <View className="flex-1 justify-center items-center mt-20">
                            <Ionicons name="file-tray-outline" size={60} color="#9CA3AF" />
                            <Text className="text-lg text-gray-400 mt-4">No bookings found.</Text>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
};

export default BookingScreen;