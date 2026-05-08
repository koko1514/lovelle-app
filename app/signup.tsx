import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeOutUp } from "react-native-reanimated";
import { useLanguage } from "../context/LanguageContext";

export default function SignUpScreen() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0); // 0-3
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const validateEmail = (text: string) => {
    setEmail(text);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (text === "") {
      setEmailError("");
    } else if (!emailRegex.test(text)) {
      setEmailError(t('invalid_email'));
    } else {
      setEmailError("");
    }
  };

  const validateConfirmPassword = (text: string) => {
    setConfirmPassword(text);
    if (text === "") {
      setConfirmPasswordError("");
    } else if (text !== password) {
      setConfirmPasswordError(t('passwords_not_match'));
    } else {
      setConfirmPasswordError("");
    }
  };

  const checkPasswordStrength = (text: string) => {
    setPassword(text);
    
    // Cross-validate confirm password if it's not empty
    if (confirmPassword !== "") {
      if (text !== confirmPassword) {
        setConfirmPasswordError(t('passwords_not_match'));
      } else {
        setConfirmPasswordError("");
      }
    }

    if (text === "") {
      setPasswordStrength(0);
      return;
    }

    let strength = 0;
    if (text.length >= 6) strength++;
    if (text.length >= 6 && (/[0-9]/.test(text) || /[!@#$%^&*]/.test(text))) strength++;
    if (text.length >= 8 && /[0-9]/.test(text) && /[!@#$%^&*]/.test(text) && /[A-Z]/.test(text)) strength++;
    
    setPasswordStrength(strength);
  };

  const getStrengthColor = () => {
    if (passwordStrength === 1) return "#ef4444"; // Red
    if (passwordStrength === 2) return "#f59e0b"; // Amber/Yellow
    if (passwordStrength === 3) return "#10b981"; // Green
    return "#e5e7eb"; // Gray
  };

  const getStrengthText = () => {
    if (passwordStrength === 1) return t("weak");
    if (passwordStrength === 2) return t("fair");
    if (passwordStrength === 3) return t("strong");
    return "";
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
          <View className="flex-row items-center justify-center mb-5 mt-2 relative w-full h-14">
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.back()}
              className="absolute left-0 w-12 h-12 bg-white items-center justify-center rounded-full shadow-sm shadow-black border border-gray-100 z-10"
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={25} color="black" />
            </TouchableOpacity>

            {/* Title */}
            <Text className="text-3xl font-lexend-bold text-black mt-5">
              {t('sign_up')}
            </Text>
          </View>

          {/* Subtitle */}
          <Text className="text-gray-400 font-lexend text-xs text-center px-4 mb-5 max-w-sm mx-auto">
            Join Lovelle and start your elegant fashion journey today.
          </Text>

          {/* Form Fields */}
          <View className="space-y-4 mb-6">
            {/* Full Name */}
            <View className="flex-row items-center bg-white px-4 h-16 rounded-full shadow-sm shadow-black border border-gray-100 pl-5">
              <Ionicons name="person" size={20} color="black" />
              <TextInput
                placeholder={t('full_name')}
                className="flex-1 text-xs font-lexend text-black ml-3"
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* Email Container */}
            <View>
              <View 
                className={`flex-row items-center bg-white px-4 h-16 rounded-full shadow-sm shadow-black border pl-5 ${
                  emailError ? "border-red-500" : "border-gray-100"
                }`}
              >
                <Ionicons name="mail" size={20} color={emailError ? "#ef4444" : "black"} />
                <TextInput
                  placeholder={t('email_placeholder')}
                  className="flex-1 text-xs font-lexend text-black ml-3"
                  placeholderTextColor="#9ca3af"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={validateEmail}
                />
              </View>
              {emailError ? (
                <Animated.View 
                  entering={FadeInDown.duration(300)} 
                  exiting={FadeOutUp.duration(300)}
                  className="pl-5 mt-2"
                >
                  <Text className="text-red-500 font-lexend text-[10px]">
                    {emailError}
                  </Text>
                </Animated.View>
              ) : null}
            </View>

            {/* Password Container */}
            <View>
              <View className="flex-row items-center bg-white px-4 h-16 rounded-full shadow-sm shadow-black border border-gray-100 pl-5">
                <Ionicons name="lock-closed" size={20} color="black" />
                <TextInput
                  placeholder={t('password_placeholder')}
                  className="flex-1 text-xs font-lexend text-black ml-3"
                  placeholderTextColor="#9ca3af"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={checkPasswordStrength}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color="black"
                  />
                </TouchableOpacity>
              </View>
              
              {/* Password Strength Indicator */}
              {password.length > 0 && (
                <Animated.View 
                  entering={FadeInDown.duration(300)}
                  className="px-5 mt-3"
                >
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-[10px] font-lexend text-gray-500">
                      Strength: <Text style={{ color: getStrengthColor() }} className="font-lexend-bold">{getStrengthText()}</Text>
                    </Text>
                  </View>
                  <View className="flex-row space-x-2">
                    {[1, 2, 3].map((index) => (
                      <View 
                        key={index}
                        className="flex-1 h-1 rounded-full"
                        style={{ 
                          backgroundColor: index <= passwordStrength ? getStrengthColor() : "#f3f4f6" 
                        }}
                      />
                    ))}
                  </View>
                </Animated.View>
              )}
            </View>

            {/* Confirm Password Container */}
            <View>
              <View 
                className={`flex-row items-center bg-white px-4 h-16 rounded-full shadow-sm shadow-black border pl-5 ${
                  confirmPasswordError ? "border-red-500" : "border-gray-100"
                }`}
              >
                <Ionicons name="lock-closed" size={20} color={confirmPasswordError ? "#ef4444" : "black"} />
                <TextInput
                  placeholder={t('confirm_password')}
                  className="flex-1 text-xs font-lexend text-black ml-3"
                  placeholderTextColor="#9ca3af"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={validateConfirmPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <Ionicons
                    name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                    size={20}
                    color="black"
                  />
                </TouchableOpacity>
              </View>
              {confirmPasswordError ? (
                <Animated.View 
                  entering={FadeInDown.duration(300)} 
                  exiting={FadeOutUp.duration(300)}
                  className="pl-5 mt-2"
                >
                  <Text className="text-red-500 font-lexend text-[10px]">
                    {confirmPasswordError}
                  </Text>
                </Animated.View>
              ) : null}
            </View>
          </View>

          {/* Terms Checkbox */}
          <TouchableOpacity
            className="flex-row items-center mb-8"
            onPress={() => setAgreeTerms(!agreeTerms)}
            activeOpacity={1}
          >
            <View
              className={`w-5 h-5 rounded-full border items-center justify-center ml-3 ${
                agreeTerms ? "bg-black border-black" : "border-gray-300"
              }`}
            >
              {agreeTerms && (
                <Ionicons name="checkmark" size={14} color="white" />
              )}
            </View>
            <Text className="flex-1 text-gray-500 font-lexend text-xs ml-2">
              {t('agree_to_terms')}{" "}
              <Text className="text-black font-lexend-bold underline">
                {t('terms')}
              </Text>
              {language === 'Bahasa Indonesia' ? "\n" : " "}
              {t('and')}{" "}
              <Text className="text-black font-lexend-bold underline">
                {t('privacy_policy')}
              </Text>
            </Text>
          </TouchableOpacity>

          {/* Submit Button */}
          <TouchableOpacity
            className="bg-black py-4 rounded-full items-center mb-5 shadow-lg active:bg-gray-800"
            activeOpacity={0.9}
            onPress={() => router.replace("/onboarding")}
          >
            <Text className="text-white font-lexend-bold text-lg">{t('sign_up')}</Text>
          </TouchableOpacity>

          {/* Footer */}
          <View className="flex-row justify-center mb-8">
            <Text className="text-gray-400 font-lexend text-xs">
              {t('already_have_account')}{" "}
            </Text>
            <TouchableOpacity onPress={() => router.replace("/signin")}>
              <Text className="text-black font-lexend-bold text-xs underline">
                {t('sign_in')}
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
