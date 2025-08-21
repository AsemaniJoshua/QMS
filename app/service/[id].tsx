import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import servicesData from '@/data/services.json';

const ServiceDetailScreen = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const service = servicesData.find(s => s.id === id);
    const [selectedLocation, setSelectedLocation] = useState<any>(null);

    useEffect(() => {
        if (service && service.locations.length > 0) {
            setSelectedLocation(service.locations[0]); // Select first location by default
        }
    }, [service]);

    if (!service) {
        return (
            <SafeAreaView className="flex-1 bg-white">
                <View className="flex-1 justify-center items-center">
                    <Text className="text-lg text-gray-500">Service not found.</Text>
                </View>
            </SafeAreaView>
        );
    }

    const isServiceOpen = (location: any) => {
        if (!location) return false;

        const now = new Date();
        const currentDay = now.toLocaleString('en-US', { weekday: 'long' });
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        const [openTimeStr, closeTimeStr] = location.operating_hours.split('-');
        const [openHour, openMinute] = openTimeStr.split(':').map(Number);
        const [closeHour, closeMinute] = closeTimeStr.split(':').map(Number);

        const isWorkingDay = location.working_days.includes(currentDay);

        if (!isWorkingDay) return false;

        const totalCurrentMinutes = currentHour * 60 + currentMinute;
        const totalOpenMinutes = openHour * 60 + openMinute;
        const totalCloseMinutes = closeHour * 60 + closeMinute;

        return totalCurrentMinutes >= totalOpenMinutes && totalCurrentMinutes <= totalCloseMinutes;
    };

    const handleJoinQueue = (locationId: string, subServiceId: string, subServiceName: string) => {
        Alert.alert(
            'Confirm',
            `Are you sure you want to join the queue for ${subServiceName} at ${selectedLocation?.name}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Join', onPress: () => {
                    // Here you would add the logic to actually join the queue.
                    // This would involve sending data to your backend: service.id, locationId, subServiceId
                    Alert.alert('Success', `You have joined the queue for ${subServiceName} at ${selectedLocation?.name}.`);
                    router.back();
                } },
            ]
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <ScrollView showsVerticalScrollIndicator={false}>
                <View className="p-6">
                    <TouchableOpacity onPress={() => router.back()} className="mb-4">
                        <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
                    </TouchableOpacity>

                    <View className="items-center mb-8">
                        <Image source={{ uri: service.logo }} className="w-24 h-24 rounded-2xl mb-4" />
                        <Text className="text-3xl font-bold text-gray-800 text-center">{service.name}</Text>
                        <Text className="text-base text-gray-500 mt-1">{service.category}</Text>
                    </View>

                    {/* Location Selection */}
                    {service.locations.length > 1 && (
                        <View className="mb-6">
                            <Text className="text-xl font-bold text-gray-800 mb-3">Select Location</Text>
                            <View className="bg-white rounded-xl p-3 shadow-sm">
                                {service.locations.map(location => (
                                    <TouchableOpacity
                                        key={location.id}
                                        onPress={() => setSelectedLocation(location)}
                                        className={`p-3 rounded-lg ${selectedLocation?.id === location.id ? 'bg-blue-100' : ''}`}
                                    >
                                        <Text className={`text-base ${selectedLocation?.id === location.id ? 'text-blue-600 font-semibold' : 'text-gray-800'}`}>{location.name}</Text>
                                        <Text className="text-sm text-gray-500">{location.address}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Operating Hours */}
                    {selectedLocation && (
                        <View className="mb-6 bg-white rounded-xl p-4 shadow-sm">
                            <Text className="text-xl font-bold text-gray-800 mb-3">Operating Hours</Text>
                            <Text className="text-base text-gray-700">{selectedLocation.operating_hours}</Text>
                            <Text className="text-sm text-gray-500">{selectedLocation.working_days.join(', ')}</Text>
                            <View className="flex-row items-center mt-2">
                                <Ionicons 
                                    name={isServiceOpen(selectedLocation) ? "checkmark-circle-outline" : "close-circle-outline"} 
                                    size={20} 
                                    color={isServiceOpen(selectedLocation) ? "#10B981" : "#EF4444"} 
                                />
                                <Text className={`ml-2 text-base font-semibold ${isServiceOpen(selectedLocation) ? 'text-green-600' : 'text-red-600'}`}>
                                    {isServiceOpen(selectedLocation) ? 'Open Now' : 'Closed'}
                                </Text>
                            </View>
                        </View>
                    )}

                    {/* Available Services / Queues */}
                    {selectedLocation && (
                        <View>
                            <Text className="text-xl font-bold text-gray-800 mb-4">Available Queues at {selectedLocation.name}</Text>
                            {selectedLocation.services.map((subService: any) => (
                                <View key={subService.id} className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
                                    <Text className="text-lg font-bold text-gray-800">{subService.name}</Text>
                                    <Text className="text-sm text-gray-500 my-2">{subService.description}</Text>
                                    <TouchableOpacity 
                                        onPress={() => handleJoinQueue(selectedLocation.id, subService.id, subService.name)}
                                        className={`rounded-full p-3 items-center mt-2 ${isServiceOpen(selectedLocation) ? 'bg-blue-600' : 'bg-gray-400'}`}
                                        disabled={!isServiceOpen(selectedLocation)}
                                    >
                                        <Text className="text-white font-bold">Join Queue</Text>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ServiceDetailScreen;