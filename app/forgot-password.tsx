import React from "react";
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
import { useLanguage } from "../context/LanguageContext";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams();
  const { t } = useLanguage();
  
  const isFromSettings = from === "settings";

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
              className="absolute left-0 w-12 h-12 bg-white rounded-full border border-gray-100 items-center justify-center shadow-lg shadow-gray-300 z-10"
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={25} color="black" />
            </TouchableOpacity>
          </View>

          {/* Title Area */}
          <View className="items-center mb-5 -mt-3">
            <Text className="text-3xl font-lexend-bold text-black text-center">
              {isFromSettings ? t('change_password') : t('forgot_password')}
            </Text>
          </View>

          {/* Subtitle */}
          <Text className="text-gray-400 font-lexend text-xs text-center px-4 mb-10 mt-2 max-w-sm mx-auto">
            {t('forgot_password_subtitle')}
          </Text>

          {/* Email Input */}
          <View className="flex-row items-center bg-white rounded-full px-4 h-16 shadow-sm shadow-black border border-gray-100 pl-5 mb-10">
            <Ionicons name="mail" size={20} color="black" />
            <TextInput
              placeholder={t('email_placeholder')}
              className="flex-1 text-xs font-lexend text-black ml-3"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={() => {
              if (from === "settings") {
                router.replace({ pathname: "/verify-otp", params: { from } });
              } else {
                router.push({ pathname: "/verify-otp", params: { from } });
              }
            }}
            className="bg-black py-4 rounded-full items-center mb-5 shadow-sm shadow-black border border-gray-100 active:bg-gray-800"
            activeOpacity={0.9}
          >
            <Text className="text-white font-lexend-bold text-lg">{t('continue')}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
