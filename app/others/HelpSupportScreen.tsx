import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HelpSupportScreen = () => {
  const router = useRouter();

  const handleContactSupport = () => {
    Linking.openURL('mailto:support@queueless.com');
  };

  const handleVisitFAQ = () => {
    Linking.openURL('https://www.queueless.com/faq'); // Placeholder URL
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <TouchableOpacity onPress={() => router.back()} className="mb-8">
              <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
          </TouchableOpacity>

          <View className="items-center mb-10">
            <Text className="text-3xl font-bold text-gray-800">Help & Support</Text>
          </View>

          <View className="w-full bg-white rounded-2xl p-4 shadow-sm mb-6">
            <Text className="text-xl font-bold text-gray-800 mb-4">Need Assistance?</Text>

            <TouchableOpacity 
                onPress={handleContactSupport}
                className="flex-row items-center py-3 border-b border-gray-100"
            >
              <Ionicons name="mail-outline" size={24} color="#2563EB" />
              <Text className="ml-4 text-base text-gray-700">Contact Support</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                onPress={handleVisitFAQ}
                className="flex-row items-center py-3"
            >
              <Ionicons name="information-circle-outline" size={24} color="#2563EB" />
              <Text className="ml-4 text-base text-gray-700">Visit our FAQ</Text>
            </TouchableOpacity>
          </View>

          <View className="w-full bg-white rounded-2xl p-4 shadow-sm">
            <Text className="text-xl font-bold text-gray-800 mb-4">About QueueLess</Text>
            <Text className="text-base text-gray-600 mb-2">
              QueueLess is designed to eliminate long waiting times at public and high-traffic service offices.
            </Text>
            <Text className="text-base text-gray-600">
              Our mission is to give people their time back, one queue at a time.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpSupportScreen;
