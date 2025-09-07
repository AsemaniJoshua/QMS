import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
        Alert.alert('Error', 'Please fill all fields.');
        return;
    }

    try {
        const user_data = await AsyncStorage.getItem(email);

        if (!user_data) {
            Alert.alert('Error', 'User with this email does not exist.');
            return;
        }

        const user = JSON.parse(user_data);

        if (user.password !== password) {
            Alert.alert('Error', 'Invalid password.');
            return;
        }

        await AsyncStorage.setItem('currentUser', email);

        Toast.show({
            type: 'customAlert',
            text1: 'Login Successful',
            text2: 'Welcome back!',
            props: { type: 'success' }
        });
        router.replace('/(tabs)');
    } catch (error) {
        console.error('Error logging in:', error);
        Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-6">
        <TouchableOpacity onPress={() => router.back()} className="mb-8">
            <Ionicons name="arrow-back-outline" size={28} color="#1F2937" />
        </TouchableOpacity>

        <View className="items-center mb-10">
          <Text className="text-4xl font-bold text-gray-800">Welcome Back!</Text>
          <Text className="text-base text-gray-500 mt-1">Sign in to your account</Text>
        </View>

        <View className="w-full">
          <TextInput
            className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base"
            placeholder="Email"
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
          <TouchableOpacity onPress={() => router.push('/auth/forgotPassword')} className="self-end mt-2">
            <Text className="text-blue-600 font-semibold">Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={handleLogin}
          className="w-full h-14 rounded-full justify-center items-center mt-8 bg-blue-600 shadow-lg"
        >
          <Text className="text-white text-lg font-bold">Login</Text>
        </TouchableOpacity>

        <View className="mt-8 flex-row justify-center">
            <Text className="text-gray-600">Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('./signup')}>
              <Text className="text-blue-600 font-semibold">Sign Up</Text>
            </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;