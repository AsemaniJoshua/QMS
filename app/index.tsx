import { useRouter, SplashScreen } from 'expo-router';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AppEntry = () => {
  const router = useRouter();

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const value = await AsyncStorage.getItem('onboardingCompleted');
        if (value !== null) {
          router.replace('/(tabs)');
        } else {
          router.replace('/onboarding');
        }
      } catch (e) {
        console.error("Failed to load onboarding status", e);
        router.replace('/onboarding');
      } finally {
        SplashScreen.hideAsync();
      }
    };

    checkOnboarding();
  }, []);

  return null;
};

export default AppEntry;
