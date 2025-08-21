import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import servicesData from '@/data/services.json';

const ServicesScreen = () => {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="p-6">
                <Text className="text-3xl font-bold text-gray-800 mb-6">All Services</Text>
                <FlatList
                    data={servicesData}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity 
                            onPress={() => router.push(`/service/${item.id}`)}
                            className="bg-white rounded-2xl p-4 mb-3 flex-row items-center shadow-sm">
                            <Image source={{ uri: item.logo }} className="w-12 h-12 rounded-xl" />
                            <View className="flex-1 ml-4">
                                <Text className="text-base font-bold text-gray-800">{item.name}</Text>
                                <Text className="text-sm text-gray-500">{item.category}</Text>
                            </View>
                            <Ionicons name="chevron-forward-outline" size={24} color="#9CA3AF" />
                        </TouchableOpacity>
                    )}
                />
            </View>
        </SafeAreaView>
    );
};

export default ServicesScreen;
