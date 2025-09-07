import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View, ScrollView, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import profileData from '@/data/profile.json';
import Toast from 'react-native-toast-message';

const EditProfileScreen = () => {
  const router = useRouter();
  const [fullName, setFullName] = useState(profileData.full_name);
  const [email, setEmail] = useState(profileData.email);
  const [phoneNumber, setPhoneNumber] = useState(profileData.phone_number);
  const [address, setAddress] = useState(profileData.address || ''); // Initialize with existing address or empty string

  const handleSave = () => {
    // Simulate saving profile changes
    console.log('Saving profile:', { fullName, email, phoneNumber, address });
    Toast.show({
      type: 'customAlert',
      text1: 'Profile Updated',
      text2: 'Your profile has been saved successfully!',
      props: { type: 'success' }
    });
    router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="p-6">
          <TouchableOpacity onPress={() => router.back()} className="mb-8">
              <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
          </TouchableOpacity>

          <View className="items-center mb-10">
            <Text className="text-3xl font-bold text-gray-800">Edit Profile</Text>
            <Image
                source={{ uri: profileData.profile_picture }}
                className="w-24 h-24 rounded-full mt-6 mb-4"
            />
            <TouchableOpacity>
                <Text className="text-blue-600 font-semibold">Change Profile Picture</Text>
            </TouchableOpacity>
          </View>

          <View className="w-full">
            <Text className="text-base text-gray-600 mb-2">Full Name</Text>
            <TextInput
              className="w-full h-14 bg-white rounded-xl px-4 mb-4 text-base border border-gray-200"
              placeholder="Full Name"
              placeholderTextColor="#6B7280"
              value={fullName}
              onChangeText={setFullName}
            />

            <Text className="text-base text-gray-600 mb-2">Email Address</Text>
            <TextInput
              className="w-full h-14 bg-white rounded-xl px-4 mb-4 text-base border border-gray-200"
              placeholder="Email"
              placeholderTextColor="#6B7280"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text className="text-base text-gray-600 mb-2">Phone Number</Text>
            <TextInput
              className="w-full h-14 bg-white rounded-xl px-4 mb-4 text-base border border-gray-200"
              placeholder="Phone Number"
              placeholderTextColor="#6B7280"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
            />

            <Text className="text-base text-gray-600 mb-2">Address</Text>
            <TextInput
              className="w-full h-14 bg-white rounded-xl px-4 mb-4 text-base border border-gray-200"
              placeholder="Address"
              placeholderTextColor="#6B7280"
              value={address}
              onChangeText={setAddress}
            />
          </View>

          <TouchableOpacity
            onPress={handleSave}
            className="w-full h-14 rounded-full justify-center items-center mt-8 bg-blue-600 shadow-lg"
          >
            <Text className="text-white text-lg font-bold">Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EditProfileScreen;
