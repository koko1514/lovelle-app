import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useLanguage } from "../context/LanguageContext";

export default function EditProfileScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const [name, setName] = useState("Gabriela Jocelyn");
  const [email, setEmail] = useState("marcella@gmail.com");
  const [phone, setPhone] = useState("(+62) 8123456789");

  const CustomInput = ({ label, value, onChangeText, keyboardType = "default" }: any) => (
    <View className="mb-5">
      <Text className="font-lexend text-[#D1D5DB] text-[11px] mb-2 ml-1">{label}</Text>
      <View 
        className="bg-white rounded-xl py-1.5 px-5 shadow-md shadow-black border border-gray-50"
        style={{ elevation: 3 }}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          className="font-lexend text-black text-xs h-9"
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View className="px-5 pt-5 pb-4 flex-row items-center">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-lg shadow-black/10 border border-gray-50"
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>
          <View className="flex-1 items-center mr-12">
            <Text className="font-lexend-bold text-xl text-black">{t('edit_profile')}</Text>
          </View>
        </View>

        <ScrollView 
          className="flex-1 px-8 pt-3" 
          showsVerticalScrollIndicator={false}
        >
          {/* Profile Image Area */}
          <View className="items-center mb-10">
            <View className="w-28 h-28 rounded-full overflow-hidden border-2 border-gray-100 shadow-md">
              <Image 
                source={require("../assets/images/profile.jpg")}
                className="w-full h-full"
              />
            </View>
          </View>

          {/* Form Fields */}
          <CustomInput 
            label="Full Name" 
            value={name} 
            onChangeText={setName} 
          />
          <CustomInput 
            label="Email" 
            value={email} 
            onChangeText={setEmail}
            keyboardType="email-address" 
          />
          <CustomInput 
            label="Phone Number" 
            value={phone} 
            onChangeText={setPhone}
            keyboardType="phone-pad" 
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Save Button Area */}
      <View className="px-8 pb-10">
        <TouchableOpacity 
          className="bg-black py-5 rounded-full shadow-lg shadow-black/20"
          activeOpacity={0.9}
          onPress={() => router.back()}
        >
          <Text className="text-white font-lexend-bold text-base text-center tracking-widest uppercase">
            {t('save')}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
