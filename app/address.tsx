import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

interface Address {
  id: number;
  label: string;
  name: string;
  phone: string;
  street: string;
  district: string;
  city: string;
  postalCode: string;
  province: string;
  country: string;
  selected: boolean;
}

const initialAddresses = [
  {
    id: 1,
    label: "Home",
    name: "Gabriela Jocelyn",
    phone: "(+62) 8123456789",
    street: "Jalan Lavender Blok A1 No. 12",
    district: "Aurora Residence",
    city: "Bandung",
    postalCode: "40123",
    province: "Jawa Barat",
    country: "Indonesia",
    selected: true,
  },
];

export default function AddressScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { from, address } = useLocalSearchParams();
  const [addresses] = useState<Address[]>(initialAddresses);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 pt-5 pb-4">
        <TouchableOpacity
          onPress={() => {
            if (from === "checkout") {
              router.replace({
                pathname: "/checkout",
                params: address ? { address: address as string } : {},
              });
            } else {
              router.back();
            }
          }}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="flex-1 items-center mr-10">
          <Text className="font-lexend-bold text-xl text-black">{t('addresses')}</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-5 pt-4"
      >
        {addresses.length === 0 ? (
          /* Empty State */
          <View className="flex-1 justify-center items-center mt-40">
            <Text className="font-lexend text-base text-gray-300 text-center">
              {t('no_saved_addresses')}
            </Text>
          </View>
        ) : (
          /* Address List */
          addresses.map((addr) => (
            <TouchableOpacity
              key={addr.id}
              activeOpacity={0.9}
              className="bg-white border border-gray-100 rounded-[24px] p-6 mb-6 shadow-sm shadow-black flex-row items-center"
              onPress={() => {
                if (from === "checkout") {
                  router.replace({
                    pathname: "/checkout",
                    params: { address: JSON.stringify(addr) }
                  });
                }
              }}
            >
              <View className="flex-1">
                <View className="flex-row justify-between items-center mb-4">
                  <Text className="font-lexend-bold text-sm text-black">
                    {addr.label === "Home" ? t("home_label") : t("work_label")}
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      router.push({
                        pathname: "/add-address",
                        params: { ...addr, selected: String(addr.selected) },
                      })
                    }
                  >
                    <Text className="font-lexend text-xs text-gray-300">
                      {t('edit')}
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text className="font-lexend-bold text-sm text-black mb-2">
                  {addr.name}
                  {"\n"}
                  {addr.phone}
                </Text>

                <Text className="font-lexend text-sm text-black leading-5">
                  {addr.street}
                </Text>
                <Text className="font-lexend text-sm text-black leading-5">
                  {addr.district}, {addr.city} {addr.postalCode} {addr.province}
                </Text>
                <Text className="font-lexend text-sm text-black mt-4">
                  {addr.country}
                </Text>
              </View>

              {/* Selection Circle - Styled for Address selection */}
              {from !== "profile" && (
                <View
                  className={`w-5 h-5 rounded-full border-2 items-center justify-center ml-4 ${
                    addr.selected ? "border-black" : "border-gray-200"
                  }`}
                >
                  {addr.selected && (
                    <View className="w-2.5 h-2.5 rounded-full bg-black" />
                  )}
                </View>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Footer */}
      <View className="px-5 pb-10 pt-4 bg-white">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push("/add-address")}
          className="bg-black w-full py-4 rounded-full flex-row items-center justify-center shadow-xl shadow-gray-400"
        >
          <Ionicons name="add" size={24} color="white" className="mr-2" />
          <Text className="text-white font-lexend-bold text-lg">
            {t('add_address')}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
