import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OtpVerificationScreen = () => {
  const [otp, setOtp] = useState('');
  const router = useRouter();

  const handleVerifyOTP = () => {
    // Logic to verify OTP
    console.log('Verifying OTP:', otp);
    router.push('/auth/resetPassword');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-6">
        <TouchableOpacity onPress={() => router.back()} className="mb-8">
            <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
        </TouchableOpacity>

        <View className="items-center mb-10">
          <Text className="text-4xl font-bold text-gray-800">OTP Verification</Text>
          <Text className="text-base text-gray-500 mt-1 text-center">Enter the 6-digit code sent to your email address.</Text>
        </View>

        <View className="w-full">
          <TextInput
            className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base text-center tracking-widest"
            placeholder="------"
            placeholderTextColor="#6B7280"
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            maxLength={6}
          />
        </View>

        <TouchableOpacity
          onPress={handleVerifyOTP}
          className="w-full h-14 rounded-full justify-center items-center mt-8 bg-blue-600 shadow-lg"
        >
          <Text className="text-white text-lg font-bold">Verify Code</Text>
        </TouchableOpacity>

        <TouchableOpacity className="mt-4 items-center">
            <Text className="text-blue-600 font-semibold">Resend Code</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OtpVerificationScreen;
