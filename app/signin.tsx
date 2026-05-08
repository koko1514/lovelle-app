import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

export default function SignInScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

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

            {/* Title */}
            <Text className="text-3xl font-lexend-bold text-black mt-5">
              {t('sign_in')}
            </Text>
          </View>

          {/* Subtitle */}
          <Text className="text-gray-400 font-lexend text-xs text-center px-4 mb-5 max-w-sm mx-auto">
            Enter your email and password to continue your Lovelle experience
          </Text>

          {/* Form */}
          <View className="space-y-5 mb-6">
            <View className="flex-row items-center bg-white px-4 h-16 rounded-full shadow-sm shadow-black border border-gray-100 pl-5">
              <Ionicons name="mail" size={20} color="black" />
              <TextInput
                placeholder={t('email_placeholder')}
                className="flex-1 text-xs font-lexend text-black ml-3"
                placeholderTextColor="#9ca3af"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View className="flex-row items-center bg-white px-4 h-16 rounded-full shadow-sm shadow-black border border-gray-100 pl-5">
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
          </View>

          {/* Remember Me & Forgot Password */}
          <View className="flex-row items-center justify-between mb-8 px-2">
            <TouchableOpacity
              className="flex-row items-center"
              onPress={() => setRememberMe(!rememberMe)}
              activeOpacity={1}
            >
              <View
                className={`w-5 h-5 rounded-full border items-center justify-center mr-2 ${rememberMe ? "bg-black border-black" : "border-gray-300"}`}
              >
                {rememberMe && (
                  <Ionicons name="checkmark" size={14} color="white" />
                )}
              </View>
              <Text className="text-gray-500 font-lexend text-xs ml-1">
                {t('remember_me')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/forgot-password")}>
              <Text className="text-black font-lexend-bold text-xs underline">
                {t('forgot_password_q')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={() => router.replace("/home")}
            className="bg-black py-4 rounded-full items-center mb-5 shadow-lg active:bg-gray-800"
            activeOpacity={0.9}
          >
            <Text className="text-white font-lexend-bold text-lg">{t('sign_in')}</Text>
          </TouchableOpacity>

          {/* Footer Navigation */}
          <View className="flex-row justify-center mb-8">
            <Text className="text-gray-400 font-lexend text-xs">
              {t('dont_have_account')}{" "}
            </Text>
            <TouchableOpacity onPress={() => router.replace("/signup")}>
              <Text className="text-black font-lexend-bold text-xs underline">
                {t('sign_up')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View className="flex-row items-center mb-5">
            <View className="flex-1 h-[0.5px] bg-gray-300" />
            <Text className="text-gray-400 px-4 font-lexend text-xs">
              {t('or_continue_with')}
            </Text>
            <View className="flex-1 h-[0.5px] bg-gray-300" />
          </View>

          {/* Social Icons */}
          <View className="flex-row justify-center">
                      <TouchableOpacity
                        className="w-14 h-14 rounded-full items-center justify-center bg-white mx-3 shadow-sm shadow-black border border-gray-100"
                        activeOpacity={0.7}
                      >
                        <FontAwesome name="facebook-f" size={26} color="#1877F2" />
                      </TouchableOpacity>
          
                      <TouchableOpacity
                        className="w-14 h-14 rounded-full items-center justify-center bg-white mx-3 shadow-sm shadow-black border border-gray-100"
                        activeOpacity={0.7}
                      >
                        <Image
                          source={{
                            uri: "https://cdn-icons-png.flaticon.com/512/300/300221.png",
                          }}
                          style={{ width: 26, height: 26 }}
                          resizeMode="contain"
                        />
                      </TouchableOpacity>
          
                      <TouchableOpacity
                        className="w-14 h-14 rounded-full items-center justify-center bg-white mx-3 shadow-sm shadow-black border border-gray-100"
                        activeOpacity={0.7}
                      >
                        <Ionicons name="logo-apple" size={26} color="black" />
                      </TouchableOpacity>
                    </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
