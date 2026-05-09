import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

export default function ProfileScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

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
              onPress={() => router.push("/edit-profile")}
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
                  setShowLogoutModal(true);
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

        <View className="h-20" />
      </ScrollView>

      {/* Logout Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showLogoutModal}
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/40 px-8">
          <View className="bg-white w-full max-w-[320px] rounded-[32px] py-8 px-6 items-center shadow-2xl">
            {/* Logout Icon */}
            <View className="mb-5">
              <Ionicons name="log-out-outline" size={60} color="black" />
            </View>

            {/* Confirmation Text */}
            <Text className="text-center font-lexend text-gray-500 text-base mb-8 leading-snug px-2">
              {t('logout_confirmation')}
            </Text>

            {/* Action Buttons */}
            <View className="flex-row w-full justify-between space-x-3">
              <TouchableOpacity
                className="flex-1 bg-white border border-gray-100 py-3.5 rounded-full items-center shadow-sm shadow-black"
                onPress={() => setShowLogoutModal(false)}
              >
                <Text className="text-black font-lexend-bold text-xs">{t('cancel')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                className="flex-1 bg-black py-3.5 rounded-full items-center shadow-lg shadow-black/20"
                onPress={() => {
                  setShowLogoutModal(false);
                  router.push("/");
                }}
              >
                <Text className="text-white font-lexend-bold text-xs">{t('logout')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
