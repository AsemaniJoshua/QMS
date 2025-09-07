import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import appointmentsData from '@/data/appointments.json';
import { useNavigation } from 'expo-router';

const BookingScreen = () => {
    const [activeTab, setActiveTab] = useState('Upcoming');
    const navigation = useNavigation();

    const today = new Date();
    today.setHours(0, 0, 0, 0); 

    const upcomingAppointments = appointmentsData.filter(a => new Date(a.date) >= today);
    const pastAppointments = appointmentsData.filter(a => new Date(a.date) < today);

    const renderAppointmentItem = ({ item }: { item: typeof appointmentsData[0] }) => (
        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <View className="flex-row items-start">
                <View className="bg-blue-100 p-3 rounded-xl mr-4">
                    <Ionicons name="calendar-outline" size={24} color="#2563EB" />
                </View>
                <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800">{item.organization_name}</Text>
                    <Text className="text-sm text-gray-500 mb-3">{item.service_name}</Text>
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                            <Ionicons name="time-outline" size={16} color="#6B7280" />
                            <Text className="ml-1 text-sm text-gray-600">{item.time}</Text>
                        </View>
                        <View className="flex-row items-center">
                            <Ionicons name="calendar-outline" size={16} color="#6B7280" />
                            <Text className="ml-1 text-sm text-gray-600">{item.date}</Text>
                        </View>
                    </View>
                </View>
            </View>
            <View className={`mt-4 border-t border-gray-100 pt-3 items-center ${item.status === 'Confirmed' ? 'bg-green-100' : 'bg-yellow-100'} rounded-b-xl -m-4 mt-4 p-2`}>
                <Text className={`font-bold ${item.status === 'Confirmed' ? 'text-green-700' : 'text-yellow-700'}`}>{item.status}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-1 p-6">
                {/* Header */}
                <View className="flex-row items-center justify-between mb-6">
                    <Text className="text-3xl font-bold text-gray-800">My Appointments</Text>
                </View>

                {/* Tabs */}
                <View className="flex-row bg-gray-200 rounded-full p-1 mb-6">
                    <TouchableOpacity
                        className={`flex-1 p-2 rounded-full ${activeTab === 'Upcoming' ? 'bg-white shadow' : ''}`}
                        onPress={() => setActiveTab('Upcoming')}
                    >
                        <Text className={`text-center font-semibold ${activeTab === 'Upcoming' ? 'text-blue-600' : 'text-gray-600'}`}>Upcoming</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className={`flex-1 p-2 rounded-full ${activeTab === 'Past' ? 'bg-white shadow' : ''}`}
                        onPress={() => navigation.navigate('past')}
                    >
                        <Text className={`text-center font-semibold ${activeTab === 'Past' ? 'text-blue-600' : 'text-gray-600'}`}>Past</Text>
                    </TouchableOpacity>
                </View>

                {/* List */}
                <FlatList
                    data={activeTab === 'Upcoming' ? upcomingAppointments : pastAppointments}
                    renderItem={renderAppointmentItem}
                    keyExtractor={(item) => item.appointment_id}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={() => (
                        <View className="flex-1 justify-center items-center mt-20">
                            <Ionicons name="file-tray-outline" size={60} color="#9CA3AF" />
                            <Text className="text-lg text-gray-400 mt-4">No appointments found.</Text>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
};

export default BookingScreen;
