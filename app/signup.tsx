import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function SignUpScreen() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24 }}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-12 h-12 rounded-full border border-gray-200 items-center justify-center mb-6 mt-2"
          >
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>

          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-black mb-2">Sign Up</Text>
            <Text className="text-gray-500 text-center px-4 leading-5">
              Join Lovelle and start your elegant fashion journey today.
            </Text>
          </View>

          {/* Form */}
          <View className="mb-6">
            <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-4 mb-4 shadow-sm">
              <Ionicons name="person-outline" size={22} color="#9ca3af" />
              <TextInput
                placeholder="Full Name"
                className="flex-1 text-base text-black ml-3"
                placeholderTextColor="#9ca3af"
              />
            </View>

            <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-4 mb-4 shadow-sm">
              <Ionicons name="mail-outline" size={22} color="#9ca3af" />
              <TextInput
                placeholder="Email Address"
                className="flex-1 text-base text-black ml-3"
                placeholderTextColor="#9ca3af"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-4 mb-4 shadow-sm">
              <Ionicons name="lock-closed-outline" size={22} color="#9ca3af" />
              <TextInput
                placeholder="Password"
                className="flex-1 text-base text-black ml-3"
                placeholderTextColor="#9ca3af"
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={22}
                  color="#9ca3af"
                />
              </TouchableOpacity>
            </View>

            <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-4 mb-4 shadow-sm">
              <Ionicons name="lock-closed-outline" size={22} color="#9ca3af" />
              <TextInput
                placeholder="Confirm Password"
                className="flex-1 text-base text-black ml-3"
                placeholderTextColor="#9ca3af"
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                  size={22}
                  color="#9ca3af"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Terms Checkbox */}
          <TouchableOpacity
            className="flex-row items-center mb-8"
            onPress={() => setAgreeTerms(!agreeTerms)}
            activeOpacity={0.7}
          >
            <View
              className={`w-6 h-6 rounded-md border items-center justify-center mr-3 ${agreeTerms ? "bg-black border-black" : "border-gray-300"}`}
            >
              {agreeTerms && (
                <Ionicons name="checkmark" size={16} color="white" />
              )}
            </View>
            <Text className="text-gray-600">
              I agree to the Terms and Privacy Policy
            </Text>
          </TouchableOpacity>

          {/* Submit Button */}
          <TouchableOpacity className="bg-black py-4 rounded-full items-center mb-8 shadow-md">
            <Text className="text-white font-bold text-lg tracking-wide">
              Sign Up
            </Text>
          </TouchableOpacity>

          {/* Footer Navigation */}
          <View className="flex-row justify-center mb-10">
            <Text className="text-gray-500">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/signin")}>
              <Text className="text-black font-bold">Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Social Logins */}
          <View className="flex-row items-center mb-8">
            <View className="flex-1 h-[1px] bg-gray-200" />
            <Text className="text-gray-400 px-4 font-medium">
              Or continue with
            </Text>
            <View className="flex-1 h-[1px] bg-gray-200" />
          </View>

          <View className="flex-row justify-center mb-6">
            <TouchableOpacity className="w-14 h-14 rounded-full border border-gray-200 items-center justify-center bg-white mx-3 shadow-sm">
              <Ionicons name="logo-facebook" size={26} color="#1877F2" />
            </TouchableOpacity>
            <TouchableOpacity className="w-14 h-14 rounded-full border border-gray-200 items-center justify-center bg-white mx-3 shadow-sm">
              <Ionicons name="logo-google" size={26} color="#DB4437" />
            </TouchableOpacity>
            <TouchableOpacity className="w-14 h-14 rounded-full border border-gray-200 items-center justify-center bg-white mx-3 shadow-sm">
              <Ionicons name="logo-apple" size={26} color="black" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
