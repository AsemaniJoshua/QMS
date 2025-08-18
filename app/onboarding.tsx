import { ONBOARDING_SLIDES } from '@/data/mock';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OnboardingItem = ({ item }: { item: typeof ONBOARDING_SLIDES[0] }) => {
  return (
    <View className="flex-1 items-center justify-center p-10">
      <Ionicons name={item.icon} size={120} color="#3B82F6" />
      <Text className="text-3xl font-bold text-center mt-10 mb-4 text-gray-800">{item.title}</Text>
      <Text className="text-base text-center text-gray-600">{item.description}</Text>
    </View>
  );
};

const OnboardingScreen = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    router.replace('/auth/login');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        <FlatList
          data={ONBOARDING_SLIDES}
          renderItem={({ item }) => <OnboardingItem item={item} />}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
        />
      </View>

      {/* Footer with buttons */}
      <View className="px-6 pb-8">
        <TouchableOpacity
          onPress={handleGetStarted}
          className="h-14 rounded-full justify-center items-center bg-blue-600 shadow-lg"
        >
          <Text className="text-white text-lg font-bold">Get Started</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.replace('/(tabs)')}
          className="mt-4"
        >
          <Text className="text-center text-gray-500 font-semibold">Skip for now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;