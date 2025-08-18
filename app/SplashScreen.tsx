// File: app/screens/SplashScreen.js

import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const SplashScreen = () => {
   

    // Simulating app loading time
    useEffect(() => {
        const timer = setTimeout(() => {           
           router.replace("/onboarding")
        }, 3000); // 3 seconds

        return () => clearTimeout(timer);
    }, []);



    return (
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar style="dark" />
            <View className="flex-1 justify-center items-center">
                <Image
                    source={require("@/assets/images/splash.png")}
                    className="w-[150px] h-[150px]"
                    resizeMode="contain"
                />
                <Text className="text-3xl font-bold mt-5 text-blue-800">
                    QueueLess
                </Text>
                <Text className="text-3xl font-semibold mt-5 text-blue-800">
                    Management System
                </Text>
            </View>
        </SafeAreaView>
    );
};

export default SplashScreen;