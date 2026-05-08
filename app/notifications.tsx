import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

export default function NotificationsScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  const notificationsData = [
    {
      id: 1,
      title: t("notification_1_title"),
      desc: t("notification_1_desc"),
      time: t("one_day_ago"),
      image: require("../assets/images/notif_1.png"),
    },
    {
      id: 2,
      title: t("notification_2_title"),
      desc: t("notification_2_desc"),
      time: t("one_week_ago"),
      image: require("../assets/images/notif_2.png"),
    },
  ];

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
          <Text className="font-lexend-bold text-xl text-black">{t('notifications')}</Text>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        className="flex-1 px-5 pt-4"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {notificationsData.map((notif) => (
          <View 
            key={notif.id}
            className="bg-white rounded-[20px] p-5 mb-8 border border-gray-50 shadow-2xl shadow-black/10"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 15 },
              shadowOpacity: 0.08,
              shadowRadius: 25,
              elevation: 8,
            }}
          >
            <View className="flex-row">
              <View>
                <Image 
                  source={notif.image} 
                  className="w-24 h-32 rounded-[15px]"
                  resizeMode="cover"
                />
              </View>
              
              <View className="flex-1 ml-5">
                <Text className="font-lexend-bold text-md text-black mb-5 mt-1">
                  {notif.title}
                </Text>
                <Text className="font-lexend text-xs text-black leading-4 opacity-80 mb-1">
                  {notif.desc}
                </Text>
                <Text className="font-lexend text-xs text-gray-300 text-right mt-4">
                  {notif.time}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
