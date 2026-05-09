import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Modal, ActivityIndicator } from "react-native";
import { useLanguage } from "../context/LanguageContext";

export default function NewPasswordScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams();
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleComplete = () => {
    if (from === "settings") {
      setShowSuccessPopup(true);
    } else {
      router.replace("/signin");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, padding: 24 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Row */}
          <View className="flex-row items-center justify-center mb-5 mt-5 relative w-full h-14">
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.back()}
              className="absolute left-0 w-12 h-12 bg-white rounded-full items-center justify-center shadow-sm shadow-black border border-gray-100 z-10"
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={25} color="black" />
            </TouchableOpacity>
          </View>

          {/* Title Area */}
          <View className="items-center mb-5 -mt-3">
            <Text className="text-3xl font-lexend-bold text-black text-center">
              {t('new_password')}
            </Text>
          </View>

          {/* Subtitle */}
          <Text className="text-gray-400 font-lexend text-xs text-center px-4 mb-10 mt-2 max-w-sm mx-auto">
            {t('new_password_subtitle')}
          </Text>

          {/* Form */}
          <View className="space-y-6 mb-10">
            {/* Password Input */}
            <View className="flex-row items-center bg-white border border-gray-100 rounded-full px-4 h-16 shadow-sm shadow-black pl-5">
              <Ionicons name="lock-closed" size={20} color="black" />
              <TextInput
                placeholder={t('password_placeholder')}
                className="flex-1 text-xs font-lexend text-black ml-3"
                placeholderTextColor="#9ca3af"
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="black"
                />
              </TouchableOpacity>
            </View>

            {/* Confirm Password Input */}
            <View className="flex-row items-center bg-white border border-gray-100 rounded-full px-4 h-16 shadow-sm shadow-black pl-5">
              <Ionicons name="lock-closed" size={20} color="black" />
              <TextInput
                placeholder={t('confirm_password')}
                className="flex-1 text-xs font-lexend text-black ml-3"
                placeholderTextColor="#9ca3af"
                secureTextEntry={true}
              />
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleComplete}
            className="bg-black py-4 rounded-full items-center mb-5 shadow-lg active:bg-gray-800"
            activeOpacity={0.9}
            disabled={isLoading}
          >
            <Text className="text-white font-lexend-bold text-lg">
              {t('continue')}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Blur Loading Overlay */}
      <Modal transparent visible={isLoading} animationType="none">
        <BlurView intensity={40} tint="light" className="flex-1 justify-center items-center" experimentalBlurMethod="dimezisBlurView">
          <ActivityIndicator size="large" color="#000000" />
        </BlurView>
      </Modal>

      {/* Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showSuccessPopup}
        onRequestClose={() => setShowSuccessPopup(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/40 px-6">
          <View className="bg-white w-full max-w-sm rounded-[32px] py-10 px-8 items-center shadow-lg">
            <View className="w-20 h-20 rounded-full border-[5px] border-black items-center justify-center mb-6">
              <Ionicons name="checkmark-sharp" size={45} color="black" />
            </View>
            <Text className="text-center font-lexend text-gray-500 text-lg mb-8 leading-snug">
              {t('password_updated')}
            </Text>
            <TouchableOpacity
              className="bg-black px-10 py-3.5 rounded-full items-center active:bg-gray-800"
              onPress={() => {
                setShowSuccessPopup(false);
                if (from === "settings") {
                  router.replace("/settings");
                } else {
                  router.replace("/signin");
                }
              }}
            >
              <Text className="text-white font-lexend-bold text-base">{t('continue')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
