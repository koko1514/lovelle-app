import React, { useState, useRef, useEffect } from "react";
import { BlurView } from "expo-blur";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Modal,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

export default function VerifyOTPScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams();
  const { t } = useLanguage();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef<TextInput[]>([]);
  const [timer, setTimer] = useState(180);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleVerify = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccessPopup(true);
    }, 2000);
  };

  useEffect(() => {
    if (timer > 0) {
      const intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [timer]);

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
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
              {t('verify_otp')}
            </Text>
          </View>

          {/* Subtitle */}
          <Text className="text-gray-400 font-lexend text-xs text-center px-4 mb-10 mt-2 max-w-sm mx-auto">
            {t('verify_otp_subtitle')}
          </Text>

          {/* OTP Input Row */}
          <View className="flex-row justify-center space-x-4 mb-8">
            {otp.map((digit, index) => (
              <View
                key={index}
                className="w-16 h-16 bg-white rounded-full items-center justify-center shadow-sm shadow-black border border-gray-100"
              >
                <TextInput
                  ref={(el) => {
                    if (el) inputRefs.current[index] = el;
                  }}
                  value={digit}
                  onChangeText={(text) => {
                    const newOtp = [...otp];
                    newOtp[index] = text;
                    setOtp(newOtp);

                    if (text !== "" && index < 3) {
                      inputRefs.current[index + 1]?.focus();
                    }
                  }}
                  onKeyPress={({ nativeEvent }) => {
                    if (nativeEvent.key === 'Backspace' && digit === "" && index > 0) {
                      inputRefs.current[index - 1]?.focus();
                    }
                  }}
                  className="text-2xl font-lexend text-black text-center"
                  keyboardType="number-pad"
                  maxLength={1}
                />
              </View>
            ))}
          </View>

          {/* Timer */}
          <Text className="text-gray-400 font-lexend text-sm text-center mb-10">
            {formatTime(timer)}
          </Text>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleVerify}
            className="bg-black py-4 rounded-full items-center mb-5 shadow-lg active:bg-gray-800"
            activeOpacity={0.9}
            disabled={isLoading}
          >
            <Text className="text-white font-lexend-bold text-lg">
              {t('continue')}
            </Text>
          </TouchableOpacity>

          {/* Resend Button */}
          <TouchableOpacity
            className="bg-white py-4 items-center justify-center rounded-full shadow-sm shadow-black border border-gray-100"
            activeOpacity={0.7}
          >
            <Text className="text-black font-lexend-bold text-lg">
              {t('send_again')}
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
              {t('account_verified')}
            </Text>
            <TouchableOpacity
              className="bg-black px-10 py-3.5 rounded-full items-center active:bg-gray-800"
              onPress={() => {
                setShowSuccessPopup(false);
                router.replace({ pathname: "/new-password", params: { from } });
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
