import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AuthScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center p-8">
        <Image source={{ uri: 'https://img.freepik.com/free-vector/access-control-system-abstract-concept_335657-3180.jpg?t=st=1723828293~exp=1723831893~hmac=1c1a2c63e185a8b3a7e5c5c5a5c5a5c5a5c5a5c5a5c5a5c5a5c5a5c5a5c5a5c5&w=740' }} style={{ width: '100%', height: 300, resizeMode: 'contain' }} />
        <Text className="text-4xl font-bold text-center text-gray-800 mt-8">Let's Get Started</Text>
        <Text className="text-base text-center text-gray-600 mt-4">Join QueueLess to save time and avoid long queues. Your convenience is our priority.</Text>
      </View>

      <View className="px-6 pb-8">
        <TouchableOpacity
          onPress={() => router.push('/auth/login')}
          className="h-14 rounded-full justify-center items-center bg-blue-600 shadow-lg mb-4"
        >
          <Text className="text-white text-lg font-bold">Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/auth/signup')}
          className="h-14 rounded-full justify-center items-center bg-gray-200"
        >
          <Text className="text-gray-800 text-lg font-bold">Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default AuthScreen;
