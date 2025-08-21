import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import profileData from '@/data/profile.json';

const SettingsScreen = () => {
  const router = useRouter();
  const [pushNotifications, setPushNotifications] = useState(profileData.settings.push_notifications);
  const [smsNotifications, setSmsNotifications] = useState(profileData.settings.sms_notifications);
  const [emailNotifications, setEmailNotifications] = useState(profileData.settings.email_notifications);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <TouchableOpacity onPress={() => router.back()} className="mb-8">
              <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
          </TouchableOpacity>

          <View className="items-center mb-10">
            <Text className="text-3xl font-bold text-gray-800">Settings</Text>
          </View>

          <View className="w-full bg-white rounded-2xl p-4 shadow-sm mb-6">
            <Text className="text-xl font-bold text-gray-800 mb-4">Notifications</Text>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-base text-gray-700">Push Notifications</Text>
              <Switch
                onValueChange={setPushNotifications}
                value={pushNotifications}
              />
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-base text-gray-700">SMS Notifications</Text>
              <Switch
                onValueChange={setSmsNotifications}
                value={smsNotifications}
              />
            </View>

            <View className="flex-row justify-between items-center">
              <Text className="text-base text-gray-700">Email Notifications</Text>
              <Switch
                onValueChange={setEmailNotifications}
                value={emailNotifications}
              />
            </View>
          </View>

          <View className="w-full bg-white rounded-2xl p-4 shadow-sm">
            <Text className="text-xl font-bold text-gray-800 mb-4">General</Text>

            <TouchableOpacity className="flex-row justify-between items-center py-2">
              <Text className="text-base text-gray-700">Privacy Policy</Text>
              <Ionicons name="chevron-forward-outline" size={24} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row justify-between items-center py-2">
              <Text className="text-base text-gray-700">Terms of Service</Text>
              <Ionicons name="chevron-forward-outline" size={24} color="#9CA3AF" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row justify-between items-center py-2">
              <Text className="text-base text-gray-700">About Us</Text>
              <Ionicons name="chevron-forward-outline" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;
