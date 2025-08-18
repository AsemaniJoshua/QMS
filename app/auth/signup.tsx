import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignUpScreen = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSignUp = () => {
    // Implement your sign-up logic here
    console.log('Signing up with:', { fullName, email, password });
    // Navigate to a confirmation screen or the main app
    router.replace('/(tabs)');
  };

  const handleGoToLogin = () => {
    router.push('./login');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="auto" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 justify-center items-center p-6">
          <TouchableOpacity onPress={() => router.back()} className="absolute top-16 left-6">
            <Ionicons name="arrow-back-outline" size={28} color="#000" />
          </TouchableOpacity>

          {/* Title */}
          <View className="w-full max-w-sm mb-8 items-center">
            <Image
                source={require('../../assets/images/splash.png')}
                className="w-20 h-20 mb-4"
                resizeMode="contain"
              />
            <Text className="text-3xl font-bold text-center text-gray-800">Create Account</Text>
            <Text className="text-base text-gray-500 mt-1 text-center">Join QueueLess to save time and avoid hassle.</Text>
          </View>

          {/* Input Fields */}
          <View className="w-full max-w-sm">
            <TextInput
              className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base"
              placeholder="Full Name"
              placeholderTextColor="#6B7280"
              value={fullName}
              onChangeText={setFullName}
            />
            <TextInput
              className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base"
              placeholder="Email Address"
              placeholderTextColor="#6B7280"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              className="w-full h-14 bg-gray-100 rounded-xl px-4 text-base"
              placeholder="Password"
              placeholderTextColor="#6B7280"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            onPress={handleSignUp}
            className="w-full max-w-sm h-14 rounded-full justify-center items-center mt-6 bg-blue-600 shadow-lg"
          >
            <Text className="text-white text-lg font-bold">Sign Up</Text>
          </TouchableOpacity>

          {/* Already have an account? */}
          <View className="mt-8 flex-row justify-center">
            <Text className="text-gray-600">Already have an account? </Text>
            <TouchableOpacity onPress={handleGoToLogin}>
              <Text className="text-blue-600 font-semibold">Log In</Text>
            </TouchableOpacity>
          </View>
          
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpScreen;