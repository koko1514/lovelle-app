import React, { useCallback } from "react";
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
  BackHandler,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useLanguage } from "../context/LanguageContext";

export default function WelcomeScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        // Exit the app instead of going back to splash
        BackHandler.exitApp();
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );

      return () => backHandler.remove();
    }, [])
  );

  return (
    <View className="flex-1">
      <ImageBackground
        source={require("../assets/images/welcome_img.png")}
        className="flex-1"
        resizeMode="cover"
      >
        <StatusBar style="light" />

        {/* Gunakan Gradasi agar terlihat lebih premium */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.5)", "rgba(0,0,0,0.8)"]}
          className="flex-1 justify-end"
        >
          {/* Content */}
          <View className="p-8 pb-12 w-full">
            <Animated.Text 
              entering={FadeInUp.delay(100).duration(1000).springify().damping(18).stiffness(80)}
              className="text-white text-2xl font-lexend-bold"
            >
              {t('welcome_to')}
            </Animated.Text>

            <Animated.View entering={FadeInUp.delay(250).duration(1000).springify().damping(18).stiffness(80)}>
              <Image
                source={require("../assets/images/Logo_Lovelle_white.png")}
                style={{ width: 150, height: 150 }}
                className="mb-6 self-start mt-5"
                resizeMode="contain"
              />
            </Animated.View>

            <Animated.Text 
              entering={FadeInUp.delay(400).duration(1000).springify().damping(18).stiffness(80)}
              className="text-gray-200 text-sm font-lexend mb-10"
            >
              {t('welcome_subtitle')}
            </Animated.Text>

            {/* Buttons Row */}
            <Animated.View 
              entering={FadeInUp.delay(550).duration(1000).springify().damping(18).stiffness(80)}
              className="flex-row justify-between mb-4"
            >
              <TouchableOpacity
                className="flex-1 bg-white items-center justify-center py-4 rounded-full mr-2 shadow-md"
                onPress={() => router.push("/signup")}
                activeOpacity={0.8}
              >
                <Text className="text-black font-lexend-bold text-lg">
                  {t('sign_up')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 ml-2 rounded-full overflow-hidden"
                onPress={() => router.push("/signin")}
                activeOpacity={0.7}
              >
                <BlurView
                  intensity={40}
                  tint="light"
                  className="flex-1 items-center justify-center py-4 border border-white/40 rounded-full"
                >
                  <Text className="text-white font-lexend-bold text-lg">
                    {t('sign_in')}
                  </Text>
                </BlurView>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}
