import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

export default function SupportScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Row */}
      <View className="px-4 pt-5 pb-4 flex-row items-center">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="flex-1 items-center mr-10">
          <Text className="font-lexend-bold text-xl text-black">{t('support')}</Text>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        className="flex-1 px-6 pt-6"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Customer Support Section */}
        <View className="mb-12">
          <Text className="font-lexend-bold text-md text-black mb-3">
            {t('customer_support')}
          </Text>
          <Text className="font-lexend text-xs text-gray-300 mb-6">
            {t('customer_support_subtitle')}
          </Text>

          <View 
            className="bg-white rounded-[20px] border border-gray-50 overflow-hidden"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 15 },
              shadowOpacity: 0.08,
              shadowRadius: 25,
              elevation: 8,
            }}
          >
            <TouchableOpacity 
              activeOpacity={0.7}
              className="flex-row items-center justify-between px-7 py-4 mt-3 border-b border-gray-50"
            >
              <Text className="font-lexend text-xs text-black">customercare@lovelle.com</Text>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </TouchableOpacity>
            <TouchableOpacity 
              activeOpacity={0.7}
              className="flex-row items-center justify-between px-7 py-4 mb-3"
            >
              <Text className="font-lexend text-xs text-black">https://wa.me/chat/lovelle</Text>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Return & Exchanges Section */}
        <View className="mb-10">
          <Text className="font-lexend-bold text-md text-black mb-3">
            {t('return_exchanges')}
          </Text>
          <Text className="font-lexend text-xs text-gray-300 mb-6">
            {t('return_exchanges_subtitle')}
          </Text>

          <View 
            className="bg-white rounded-[20px] border border-gray-50 overflow-hidden"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 15 },
              shadowOpacity: 0.08,
              shadowRadius: 25,
              elevation: 8,
            }}
          >
            <TouchableOpacity 
              activeOpacity={0.7}
              className="flex-row items-center justify-between px-7 py-4"
            >
              <Text className="font-lexend text-xs text-black">return@lovelle.com</Text>
              <Ionicons name="chevron-forward" size={18} color="black" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
