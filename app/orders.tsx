import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

const orders = [
  {
    id: "ORD-12345",
    items: [
      {
        id: 1,
        title: "Black Flower Velvet",
        variant: "M / Black",
        price: 700,
        quantity: 1,
        image: require("../assets/images/black-flower-velvet.png"),
        scale: 1.5,
      },
      {
        id: 2,
        title: "Soft Peach Roselle",
        variant: "M / Pink",
        price: 550,
        quantity: 1,
        image: require("../assets/images/soft-peach-roselle.png"),
        scale: 1.5,
      },
    ],
    total: 1255,
    status: "Ongoing",
  },
  {
    id: "ORD-98765",
    items: [
      {
        id: 3,
        title: "Beige Feathered Lace",
        variant: "M / Beige",
        price: 650,
        quantity: 1,
        image: require("../assets/images/beige_feathered_lace.png"),
        scale: 1.5,
      },
    ],
    total: 655,
    status: "History",
  },
];

export default function OrdersScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"Ongoing" | "History">("Ongoing");

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-4 pt-5 pb-4 flex-row items-center">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="flex-1 items-center mr-10">
          <Text className="font-lexend-bold text-xl text-black">{t('my_orders')}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6">
        {/* Tabs */}
        <View className="flex-row gap-x-4 mt-4 mb-8 px-0.5">
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setActiveTab("Ongoing")}
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: activeTab === "Ongoing" ? 0 : 0.05,
              shadowRadius: 10,
              elevation: activeTab === "Ongoing" ? 0 : 3,
              borderRadius: 16,
            }}
            className={`flex-1 py-4 rounded-[16px] items-center justify-center ${
              activeTab === "Ongoing" ? "bg-black" : "bg-white border border-gray-100"
            }`}
          >
            <Text
              className={`font-lexend-bold text-sm ${
                activeTab === "Ongoing" ? "text-white" : "text-black"
              }`}
            >
                {t('ongoing')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setActiveTab("History")}
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: activeTab === "History" ? 0 : 0.05,
              shadowRadius: 10,
              elevation: activeTab === "History" ? 0 : 3,
              borderRadius: 16,
            }}
            className={`flex-1 py-4 rounded-[16px] items-center justify-center ${
              activeTab === "History" ? "bg-black" : "bg-white border border-gray-100"
            }`}
          >
            <Text
              className={`font-lexend-bold text-sm ${
                activeTab === "History" ? "text-white" : "text-black"
              }`}
            >
                {t('history')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Order Cards */}
        {orders
          .filter((o) => o.status === activeTab)
          .map((order) => (
            <View
              key={order.id}
              className="bg-white rounded-[32px] p-6 mb-6 border border-gray-50"
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.05,
                shadowRadius: 20,
                elevation: 5,
              }}
            >
              {order.items.map((item, idx) => (
                <View
                  key={item.id}
                  className={`flex-row items-center ${
                    idx !== order.items.length - 1 ? "mb-6" : "mb-8"
                  }`}
                >
                  <View className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden items-center">
                    <Image
                      source={item.image}
                      className="w-full h-full"
                      resizeMode="contain"
                      style={{
                        transformOrigin: "top",
                        transform: [{ scale: item.scale || 1.5 }],
                      }}
                    />
                  </View>
                  <View className="ml-4 flex-1">
                    <Text className="font-lexend-bold text-sm text-black">
                      {item.title}
                    </Text>
                    <Text className="font-lexend text-xs text-gray-400 mt-1">
                      {item.variant}
                    </Text>
                    <View className="flex-row justify-between items-center mt-3">
                      <Text className="font-lexend-bold text-sm text-black">
                        ${item.price}
                      </Text>
                      <Text className="font-lexend text-xs text-gray-400">
                        x{item.quantity}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}

              {/* Card Footer */}
              <View className="flex-row justify-between items-center pt-2">
                <TouchableOpacity
                  activeOpacity={0.8}
                  className="bg-white border border-gray-100 py-2.5 px-6 rounded-full shadow-sm shadow-black"
                >
                  <Text className="font-lexend-bold text-xs text-black">
                    {order.status === "Ongoing" ? t("tracking") : t("buy_again")}
                  </Text>
                </TouchableOpacity>
                <View className="items-end">
                  <Text className="font-lexend text-[10px] text-gray-400">
                    {t('total_amount')}
                  </Text>
                  <Text className="font-lexend-bold text-md text-black mt-1">
                    ${order.total.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>
          ))}
          
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
