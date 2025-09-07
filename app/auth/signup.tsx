import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SignUpScreen = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();

  const handleSignUp = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    if (!fullName || !email || !password) {
        Alert.alert('Error', 'Please fill all fields.');
        return;
    }

    try {
        const existingUser = await AsyncStorage.getItem(email);
        if (existingUser) {
            Alert.alert('Error', 'User with this email already exists.');
            return;
        }

        const userData = {
            fullName,
            email,
            password
        }

        await AsyncStorage.setItem(email, JSON.stringify(userData));

        Toast.show({
            type: 'customAlert',
            text1: 'Account Created',
            text2: 'Your account has been created successfully!',
            props: { type: 'success' }
        });
        router.replace('/(tabs)');
    } catch (error) {
        console.error('Error signing up:', error);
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
                <Text className="text-4xl font-bold text-gray-800">Create Account</Text>
                <Text className="text-base text-gray-500 mt-1">Start your journey with QueueLess</Text>
            </View>

            <View className="w-full">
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
                    className="w-full h-14 bg-gray-100 rounded-xl px-4 mb-4 text-base"
                    placeholder="Password"
                    placeholderTextColor="#6B7280"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <TextInput
                    className="w-full h-14 bg-gray-100 rounded-xl px-4 text-base"
                    placeholder="Confirm Password"
                    placeholderTextColor="#6B7280"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />
            </View>

            <TouchableOpacity
                onPress={handleSignUp}
                className="w-full h-14 rounded-full justify-center items-center mt-8 bg-blue-600 shadow-lg"
            >
                <Text className="text-white text-lg font-bold">Sign Up</Text>
            </TouchableOpacity>

            <View className="mt-8 flex-row justify-center">
                <Text className="text-gray-600">Already have an account? </Text>
                <TouchableOpacity onPress={() => router.push('./login')}>
                    <Text className="text-blue-600 font-semibold">Log In</Text>
                </TouchableOpacity>
            </View>
        </View>
    </SafeAreaView>
  );
};

export default SignUpScreen;
