import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ResetPasswordScreen = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();

  const handleResetPassword = () => {
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    // Simulate password reset
    console.log('Simulating password reset with:', { newPassword, confirmPassword });
    Alert.alert('Success', 'Password has been reset successfully!');
    router.replace('/auth/login');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-6">
        <TouchableOpacity onPress={() => router.back()} className="mb-8">
            <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
        </TouchableOpacity>

        <View className="items-center mb-10">
          <Text className="text-4xl font-bold text-gray-800">Reset Password</Text>
          <Text className="text-base text-gray-500 mt-1 text-center">Set your new password.</Text>
        </View>

        <View className="w-full">
          <TextInput
            className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base"
            placeholder="New Password"
            placeholderTextColor="#6B7280"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
          />
          <TextInput
            className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base"
            placeholder="Confirm New Password"
            placeholderTextColor="#6B7280"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleResetPassword}
          className="w-full h-14 rounded-full justify-center items-center mt-8 bg-blue-600 shadow-lg"
        >
          <Text className="text-white text-lg font-bold">Reset Password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ResetPasswordScreen;
