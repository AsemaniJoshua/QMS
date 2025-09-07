
import { Stack } from "expo-router";
import { Text, View, Platform } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import "./global.css";
import { useEffect } from "react";
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';

// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: false,
//     shouldSetBadge: false,
//   }),
// });

// async function registerForPushNotificationsAsync() {
//   let token;
//   if (Platform.OS === 'android') {
//     await Notifications.setNotificationChannelAsync('default', {
//       name: 'default',
//       importance: Notifications.AndroidImportance.MAX,
//       vibrationPattern: [0, 250, 250, 250],
//       lightColor: '#FF231F7C',
//     });
//   }

//   const { status: existingStatus } = await Notifications.getPermissionsAsync();
//   let finalStatus = existingStatus;
//   if (existingStatus !== 'granted') {
//     const { status } = await Notifications.requestPermissionsAsync();
//     finalStatus = status;
//   }
//   if (finalStatus !== 'granted') {
//     alert('Failed to get push token for push notification!');
//     return;
//   }
//   token = (await Notifications.getExpoPushTokenAsync({ projectId: Constants.expoConfig.extra.eas.projectId })).data;
//   console.log(token);

//   return token;
// }

const toastConfig = {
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
  customAlert: ({ text1, text2, props }: any) => (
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

// async function schedulePushNotification() {
//   const existingNotifications = await Notifications.getAllScheduledNotificationsAsync();
//   if (existingNotifications.length > 0) {
//     return;
//   }
//   await Notifications.scheduleNotificationAsync({
//     content: {
//       title: "Don't forget to use the app!",
//       body: 'Here is the notification body',
//       data: { data: 'goes here' },
//     },
//     trigger: { seconds: 300, repeats: true }, // 5 minutes
//   });
// }

export default function RootLayout() {

  useEffect(() => {
    // registerForPushNotificationsAsync();
    // schedulePushNotification();
  }, []);

  return (
    <SafeAreaProvider>
      <Stack>
        {/* <Stack.Screen name="SplashScreen" options={{ headerShown: false }} /> */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="auth/index" options={{ headerShown: false }} />
        <Stack.Screen name="auth/login" options={{ headerShown: false }} />
        <Stack.Screen name="auth/signup" options={{ headerShown: false }} />
        <Stack.Screen name="auth/otpVerification" options={{ headerShown: false }} />
        <Stack.Screen name="auth/resetPassword" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="others/History" options={{ headerShown: false }} />
        <Stack.Screen name="others/ServicesScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/EditProfileScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/SettingsScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/HelpSupportScreen" options={{ headerShown: false }} />
        <Stack.Screen name="service/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="others/NotificationDetailsScreen" options={{ headerShown: false }} />
        <Stack.Screen name="others/Services" options={{ headerShown: false }} />
        <Stack.Screen name="chat" options={{ headerShown: false }} />
      </Stack>
      <Toast config={toastConfig} />
    </SafeAreaProvider>
  );
}
