import { Stack, SplashScreen, useRouter } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "./global.css"
import { useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { View, Text } from 'react-native';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const toastConfig = {
  /*
    Overwrite default toast type
    */
  success: ({ text1, props }: any) => (
    <View style={{ height: 60, width: '90%', backgroundColor: 'green', padding: 8, borderRadius: 10, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>{text1}</Text>
      <Text style={{ color: 'white', fontSize: 14 }}>{props.uuid}</Text>
    </View>
  ),
  error: ({ text1, props }: any) => (
    <View style={{ height: 60, width: '90%', backgroundColor: 'red', padding: 8, borderRadius: 10, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>{text1}</Text>
      <Text style={{ color: 'white', fontSize: 14 }}>{props.uuid}</Text>
    </View>
  ),
  info: ({ text1, props }: any) => (
    <View style={{ height: 60, width: '90%', backgroundColor: 'blue', padding: 8, borderRadius: 10, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>{text1}</Text>
      <Text style={{ color: 'white', fontSize: 14 }}>{props.uuid}</Text>
    </View>
  ),
  /*
    You can add custom toast type as well. 
    */
  sweetalert: ({ text1, text2, props }: any) => (
    <View style={{
      height: 80,
      width: '90%',
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 10,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    }}>
      <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: props.type === 'success' ? '#4CAF50' : '#F44336', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>{props.type === 'success' ? '✓' : '✗'}</Text>
      </View>
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#333' }}>{text1}</Text>
        <Text style={{ fontSize: 14, color: '#666' }}>{text2}</Text>
      </View>
    </View>
  )
};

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
      <Toast config={toastConfig} />
    </SafeAreaProvider>
  );
}