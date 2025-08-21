import { Stack, SplashScreen } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./global.css"

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="others/History" options={{ headerShown: false }} />
        <Stack.Screen name="others/ServicesScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/EditProfileScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/SettingsScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/HelpSupportScreen" options={{ headerShown: false }} />
        <Stack.Screen name="service/[id]" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
}