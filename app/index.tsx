import { useRouter, SplashScreen, useRootNavigationState } from 'expo-router';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const AppEntry = () => {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();

  useEffect(() => {
    if (!rootNavigationState?.key) return; // Wait for the root navigation state to be available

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
        SplashScreen.hideAsync(); // Hide the splash screen once navigation is determined
      }
    };

    checkOnboarding();
  }, [rootNavigationState?.key]); // Re-run effect when root navigation state changes

  return null;
};

export default AppEntry;
