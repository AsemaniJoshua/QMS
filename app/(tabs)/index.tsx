import { Ionicons } from '@expo/vector-icons';
import { useRouter, Link } from 'expo-router';
import React from 'react';
import { FlatList, Image, ScrollView, Text, TextInput, TouchableOpacity, View, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import profileData from '@/data/profile.json';
import queuesData from '@/data/queues.json';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView showsVerticalScrollIndicator={false}>
                <View className="p-6">
                    {/* Header */}
                    <View className="flex-row justify-between items-center mb-6">
                        <View>
                            <Text className="text-lg text-gray-500">Welcome back,</Text>
                            <Text className="text-3xl font-bold text-gray-800">{profileData.full_name}</Text>
                        </View>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                            <Image
                                source={{ uri: profileData.profile_picture }}
                                className="w-12 h-12 rounded-full"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Search Bar */}
                    <View className="flex-row items-center bg-white rounded-full p-2 shadow-sm mb-8">
                        <Ionicons name="search-outline" size={20} color="#6B7280" className="mx-2" />
                        <TextInput
                            placeholder="Search for services..."
                            className="flex-1 text-base"
                            placeholderTextColor="#6B7280"
                        />
                        <TouchableOpacity className="bg-blue-100 p-2 rounded-full">
                            <Ionicons name="qr-code-outline" size={24} color="#2563EB" />
                        </TouchableOpacity>
                    </View>

                    {/* Active Queues */}
                    <View className="mb-8">
                        <View className="flex-row justify-between items-center mb-4">
                            <Text className="text-xl font-bold text-gray-800">Your Active Queues</Text>
                            <TouchableOpacity onPress={() => router.push('/(tabs)/booking')}>
                                <Text className="font-semibold text-blue-600">View All</Text>
                            </TouchableOpacity>
                        </View>
                        {queuesData.length > 0 ? (
                            <FlatList
                                data={queuesData}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item) => item.queue_id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity className="bg-blue-600 rounded-2xl p-4 mr-4 shadow-lg"
                                        style={{ width: width * 0.75 }} // Adjust width to be a percentage of screen width
                                    >
                                        <Text className="text-lg font-bold text-white">{item.organization_name}</Text>
                                        <Text className="text-sm text-blue-200 mb-4">{item.service_name}</Text>
                                        <View className="flex-row justify-between items-center">
                                            <View className="items-center">
                                                <Text className="text-white font-semibold text-2xl">{item.your_position}</Text>
                                                <Text className="text-blue-200">Your Position</Text>
                                            </View>
                                            <View className="items-center">
                                                <Text className="text-white font-semibold text-2xl">{item.total_in_queue}</Text>
                                                <Text className="text-blue-200">In Queue</Text>
                                            </View>
                                        </View>
                                        <View className="bg-white/20 h-px my-3" />
                                        <Text className="text-white text-center font-semibold">Est. wait: {item.estimated_wait_time}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                        ) : (
                            <View className="items-center justify-center bg-white rounded-2xl p-8">
                                <Ionicons name="file-tray-outline" size={40} color="#9CA3AF" />
                                <Text className="mt-2 text-gray-500">You have no active queues.</Text>
                            </View>
                        )}
                    </View>

                    {/* Educational Section */}
                    <View className="bg-white rounded-2xl p-6 shadow-sm">
                        <Text className="text-xl font-bold text-gray-800 mb-3">QueueLess: Your Time, Your Way</Text>
                        <Text className="text-base text-gray-600 mb-4">
                            Say goodbye to long waiting times and endless queues. QueueLess empowers you to join virtual queues, book appointments, and track your progress in real-time, all from your phone.
                        </Text>
                        <Text className="text-base text-gray-600">
                            Experience convenience, save valuable time, and enjoy a hassle-free way to access public and private services. Your dignity and time matter to us.
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default HomeScreen;
