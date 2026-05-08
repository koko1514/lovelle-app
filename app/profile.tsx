import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

export default function ProfileScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const menuItems = [
    { id: "orders", title: t("my_orders"), icon: "chevron-forward" },
    { id: "address", title: t("my_addresses"), icon: "chevron-forward" },
    { id: "settings", title: t("settings"), icon: "chevron-forward" },
    { id: "notifications", title: t("notifications"), icon: "chevron-forward" },
    { id: "support", title: t("support"), icon: "chevron-forward" },
    { id: "logout", title: t("logout"), icon: "chevron-forward" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-5 pb-4 items-center">
        <Text className="font-lexend-bold text-xl text-black">{t('my_profile')}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6">
        {/* User Info Section */}
        <View className="flex-row items-center justify-center mt-4 mb-10">
          <View className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 shadow-lg">
            <Image
              source={require("../assets/images/profile.jpg")}
              className="w-full h-full"
            />
          </View>
          <View className="ml-5">
            <Text className="font-lexend-bold text-md text-black">
              Gabriela Jocelyn
            </Text>
            <Text className="font-lexend text-xs text-gray-500 mt-2">
              marcella@gmail.com
            </Text>
            
            <TouchableOpacity 
              activeOpacity={0.8}
              className="bg-black py-2.5 px-4 rounded-full mt-4 shadow-md self-start"
            >
              <Text className="text-white font-lexend-bold text-xs">{t('edit_profile')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu List Card */}
        <View 
          className="bg-white rounded-[32px] p-6 py-3 border border-gray-50 mb-10"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.05,
            shadowRadius: 20,
            elevation: 5,
          }}
        >
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => {
                if (item.id === "logout") {
                  router.push("/");
                } else if (item.id === "address") {
                  router.push("/address?from=profile" as any);
                } else {
                  router.push(`/${item.id}` as any);
                }
              }}
              className={`flex-row items-center justify-between py-5 ${
                index !== menuItems.length - 1 ? "border-b border-gray-50" : ""
              }`}
            >
              <Text className="font-lexend-bold text-sm text-black">
                {item.title}
              </Text>
              <Ionicons name="chevron-forward" size={20} color="black" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
