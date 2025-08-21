import { Stack, SplashScreen, useRouter } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./global.css"
import { useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        const userToken = await AsyncStorage.getItem('userToken');
        if (!userToken) {
          router.replace('/auth/login');
        } else {
          router.replace('/(tabs)');
        }
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
        SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  if (!appIsReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="auth/index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="others/History" options={{ headerShown: false }} />
        <Stack.Screen name="others/ServicesScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/EditProfileScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/SettingsScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/HelpSupportScreen" options={{ headerShown: false }} />
        <Stack.Screen name="service/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="others/NotificationDetailsScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/Services" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
}