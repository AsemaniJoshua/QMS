import { ACTIVE_QUEUES, EXPLORE_SERVICES } from '@/data/mock';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
                            <Text className="text-3xl font-bold text-gray-800">Anya Sharma</Text>
                        </View>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                            <Image
                                source={require('../../assets/images/splash.png')}
                                className="w-12 h-12 rounded-full"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Search / Join by Code */}
                    <View className="flex-row items-center bg-white rounded-full p-2 shadow-sm mb-8">
                        <Ionicons name="search-outline" size={20} color="#6B7280" className="mx-2" />
                        <TextInput
                            placeholder="Search for services or enter code"
                            className="flex-1 text-base"
                            placeholderTextColor="#6B7280"
                        />
                        <TouchableOpacity className="bg-blue-100 p-2 rounded-full">
                            <Ionicons name="qr-code-outline" size={24} color="#3B82F6" />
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
                        {ACTIVE_QUEUES.length > 0 ? (
                            <FlatList
                                data={ACTIVE_QUEUES}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity className="bg-blue-600 rounded-2xl p-4 mr-4 w-64 shadow-lg">
                                        <View className="flex-row items-center mb-2">
                                            <Ionicons name={item.icon} size={24} color="white" />
                                            <Text className="ml-3 text-lg font-bold text-white">{item.service}</Text>
                                        </View>
                                        <Text className="text-sm text-blue-200 mb-4">{item.organization}</Text>
                                        <View className="flex-row justify-between items-center">
                                            <Text className="text-white font-semibold">{item.wait}</Text>
                                            <Text className="text-white font-semibold">{item.ahead}</Text>
                                        </View>
                                        <View className="bg-white/20 h-px my-3" />
                                        <Text className="text-white text-center font-bold text-2xl">{item.ticketNumber}</Text>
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

                    {/* Explore Services */}
                    <View>
                        <Text className="text-xl font-bold text-gray-800 mb-4">Explore Services</Text>
                        {EXPLORE_SERVICES.map((item) => (
                            <TouchableOpacity key={item.id} className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm">
                                <View className="bg-blue-100 p-3 rounded-xl">
                                    <Ionicons name={item.icon} size={24} color="#3B82F6" />
                                </View>
                                <View className="flex-1 ml-4">
                                    <Text className="text-base font-bold text-gray-800">{item.name}</Text>
                                    <Text className="text-sm text-gray-500">{item.category}</Text>
                                </View>
                                <View className="items-end">
                                    <Text className="text-sm text-gray-500">{item.distance}</Text>
                                    <Text className="text-sm font-semibold text-green-600">{item.waitTime}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default HomeScreen;
                    <TouchableOpacity onPress={() => router.push('./profile')}>
                        <Ionicons name="person-circle-outline" size={30} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => router.push('./notifications')}>
                        <Ionicons name="notifications-outline" size={24} color="#000" />
                    </TouchableOpacity>
                </View>

                {/* Main Action Cards */}
                <View className="flex-row justify-between items-center mb-8">
                    <TouchableOpacity
                        onPress={handleJoinQueue}
                        className="flex-1 items-center justify-center p-4 m-1 rounded-xl bg-orange-500 shadow-md"
                    >
                        <Ionicons name="people-outline" size={32} color="white" />
                        <Text className="text-white text-base font-semibold mt-2 text-center">
                            Join a Queue
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleViewQueues}
                        className="flex-1 items-center justify-center p-4 m-1 rounded-xl bg-green-500 shadow-md"
                    >
                        <Ionicons name="ticket-outline" size={32} color="white" />
                        <Text className="text-white text-base font-semibold mt-2 text-center">
                            View My Queues
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleBookAppointment}
                        className="flex-1 items-center justify-center p-4 m-1 rounded-xl bg-blue-500 shadow-md"
                    >
                        <Ionicons name="checkmark-circle-outline" size={32} color="white" />
                        <Text className="text-white text-base font-semibold mt-2 text-center">
                            Book an Appointment
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Queue Comparison Section */}
                <View className="flex-1 rounded-2xl bg-gray-100 p-4 shadow-inner">
                    <View className="flex-row justify-between mb-4">
                        <View className="flex-1 items-center p-2 mr-2">
                            <Text className="text-lg font-bold text-gray-800 mb-2">
                                Traditional Queue
                            </Text>
                            <Ionicons name="walk-outline" size={60} color="#6B7280" />
                            <Text className="text-sm text-gray-600 mt-2 text-center">
                                • Wasted Time
                                {"\n"}• Physical Strain
                                {"\n"}• Uncertain Wait
                            </Text>
                        </View>
                        <View className="flex-1 items-center p-2 ml-2">
                            <Text className="text-lg font-bold text-gray-800 mb-2">
                                Virtual Queue
                            </Text>
                            <Ionicons name="phone-portrait-outline" size={60} color="#3B82F6" />
                            <Text className="text-sm text-gray-600 mt-2 text-center">
                                • Save Time
                                {"\n"}• Flexibility
                                {"\n"}• Real-time Updates
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default HomeScreen;