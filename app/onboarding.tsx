import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View, useWindowDimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import onboardingData from '@/data/onboarding.json';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OnboardingItem = ({ item }: { item: typeof onboardingData[0] }) => {
  const { width } = useWindowDimensions();
  return (
    <View style={{ width }} className="flex-1 items-center justify-center p-8">
      <Image source={{ uri: item.image }} style={{ width: width * 0.8, height: width * 0.8, resizeMode: 'contain' }} />
      <Text className="text-3xl font-bold text-center mt-10 mb-4 text-gray-800">{item.title}</Text>
      <Text className="text-base text-center text-gray-600">{item.description}</Text>
    </View>
  );
};

const OnboardingScreen = () => {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('onboardingCompleted', 'true');
      router.replace('/auth');
    } catch (e) {
      console.error("Failed to save onboarding status", e);
    }
  }

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      completeOnboarding();
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        <FlatList
          ref={flatListRef}
          data={onboardingData}
          renderItem={({ item }) => <OnboardingItem item={item} />}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={{
            itemVisiblePercentThreshold: 50,
          }}
        />
      </View>

      {/* Pagination */}
      <View className="flex-row justify-center my-4">
        {onboardingData.map((_, index) => (
          <View
            key={index}
            className={`h-2 w-2 rounded-full mx-1 ${currentIndex === index ? 'bg-blue-600' : 'bg-gray-300'}`}
          />
        ))}
      </View>

      {/* Footer with buttons */}
      <View className="px-6 pb-8">
        {currentIndex === onboardingData.length - 1 ? (
          <TouchableOpacity
            onPress={handleNext}
            className="h-14 rounded-full justify-center items-center bg-blue-600 shadow-lg"
          >
            <Text className="text-white text-lg font-bold">Get Started</Text>
          </TouchableOpacity>
        ) : (
          <View className="flex-row justify-between items-center">
            <TouchableOpacity onPress={handleSkip}>
              <Text className="text-gray-500 font-semibold">Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleNext}
              className="h-14 w-32 rounded-full justify-center items-center bg-blue-600 shadow-lg"
            >
              <Text className="text-white text-lg font-bold">Next</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreen;
