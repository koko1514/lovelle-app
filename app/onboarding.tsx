import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import Animated, { 
  FadeIn, 
  FadeOut, 
  useAnimatedStyle, 
  withTiming,
  Easing
} from "react-native-reanimated";
import { useLanguage } from "../context/LanguageContext";

const getOnboardingData = (t: (key: string) => string) => [
  {
    id: 1,
    title: t("onboarding_1_title"),
    description: t("onboarding_1_desc"),
    image: require("../assets/images/onboarding_1.png"),
  },
  {
    id: 2,
    title: t("onboarding_2_title"),
    description: t("onboarding_2_desc"),
    image: require("../assets/images/onboarding_2.png"),
  },
  {
    id: 3,
    title: t("onboarding_3_title"),
    description: t("onboarding_3_desc"),
    image: require("../assets/images/onboarding_3.png"),
  },
];

// Helper component for animated dots
const PaginationDot = ({ isActive }: { isActive: boolean }) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: withTiming(isActive ? 24 : 8, { 
        duration: 350, 
        easing: Easing.bezier(0.4, 0, 0.2, 1) 
      }),
      backgroundColor: withTiming(isActive ? "#000000" : "#D1D5DB", { duration: 350 }),
      opacity: withTiming(isActive ? 1 : 0.3, { duration: 350 }),
    };
  }, [isActive]);

  return (
    <Animated.View
      style={[
        { height: 8, borderRadius: 4, marginHorizontal: 6 },
        animatedStyle,
      ]}
    />
  );
};

export default function OnboardingScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { width } = useWindowDimensions();
  const [currentIndex, setCurrentIndex] = useState(0);

  const onboardingData = getOnboardingData(t);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.replace("/home"); 
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const currentItem = onboardingData[currentIndex];

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="light" />

      {/* Back Button */}
      {currentIndex > 0 && (
        <TouchableOpacity
          onPress={handleBack}
          className="absolute top-12 left-5 w-12 h-12 bg-white items-center justify-center rounded-full shadow-md shadow-black z-20 border border-gray-100"
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={25} color="black" />
        </TouchableOpacity>
      )}

      {/* Background Image Container (Animated for Fade) */}
      <Animated.View 
        key={`image-${currentIndex}`}
        entering={FadeIn.duration(600)}
        exiting={FadeOut.duration(600)}
        className="absolute top-0 left-0 w-full h-full"
      >
        <Image
          source={currentItem.image}
          className="w-full h-full"
          resizeMode="cover"
        />
      </Animated.View>

      {/* Floating Card (Stable - No global fade) */}
      <View className="absolute bottom-8 left-5 right-5 bg-white rounded-[48px] pt-8 pb-8 px-6 items-center shadow-2xl shadow-black">
        {/* Animated Text Content */}
        <Animated.View 
          key={`content-${currentIndex}`}
          entering={FadeIn.duration(400)}
          className="items-center w-full"
        >
          <Text className="text-lg font-lexend-bold text-black mb-4">
            {currentItem.title}
          </Text>

          <Text className="text-sm font-lexend text-black text-center mb-8 leading-5 px-2">
            {currentItem.description}
          </Text>
        </Animated.View>

        {/* Animated Pagination Dots */}
        <View className="flex-row justify-center items-center mb-10">
          {onboardingData.map((_, index) => (
            <PaginationDot key={index} isActive={index === currentIndex} />
          ))}
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleNext}
          className="w-full bg-black py-4 rounded-full items-center active:bg-gray-800"
          activeOpacity={0.9}
        >
          <Text className="text-white font-lexend-bold text-lg">{t('continue')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}