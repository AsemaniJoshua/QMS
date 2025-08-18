import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SocialButton = ({ icon, text, onPress }: { icon: React.ComponentProps<typeof Ionicons>['name'], text: string, onPress: () => void }) => (
    <TouchableOpacity
        onPress={onPress}
        className="w-full h-12 rounded-xl border border-gray-300 flex-row items-center justify-center bg-white mb-3 shadow-sm"
    >
        <Ionicons name={icon} size={22} color="#000" className="mr-3" />
        <Text className="text-gray-700 font-semibold">{text}</Text>
    </TouchableOpacity>
);

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    // Implement your login logic here
    router.replace('/(tabs)');
  };

  const handleGoogleLogin = () => {
    // Implement Google login logic
    console.log('Google login pressed');
  };

  const handleFacebookLogin = () => {
    // Implement Facebook login logic
    console.log('Facebook login pressed');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="auto" />
      <View className="flex-1 justify-center items-center p-6">
        
        {/* Logo and App Name */}
        <View className="items-center mb-10">
          <Image
            source={require('../../assets/images/splash.png')}
            className="w-24 h-24"
            resizeMode="contain"
          />
          <Text className="text-3xl font-bold mt-4 text-gray-800">Welcome Back</Text>
          <Text className="text-base text-gray-500 mt-1">Sign in to continue</Text>
        </View>

        {/* Input Fields */}
        <View className="w-full max-w-sm">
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
          <TouchableOpacity className="self-end mt-2">
            <Text className="text-blue-500 font-semibold">Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="w-full max-w-sm h-14 rounded-full justify-center items-center mt-6 bg-blue-600 shadow-lg"
        >
          <Text className="text-white text-lg font-bold">Login</Text>
        </TouchableOpacity>

        {/* OR Separator */}
        <View className="w-full max-w-sm flex-row items-center my-6">
          <View className="flex-1 h-px bg-gray-300" />
          <Text className="text-gray-500 mx-4">OR</Text>
          <View className="flex-1 h-px bg-gray-300" />
        </View>

        <View className="w-full max-w-sm">
            <SocialButton icon="logo-google" text="Continue with Google" onPress={handleGoogleLogin} />
            <SocialButton icon="logo-facebook" text="Continue with Facebook" onPress={handleFacebookLogin} />
        </View>
        
        {/* Sign up link */}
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