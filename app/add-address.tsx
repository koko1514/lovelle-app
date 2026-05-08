import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

const CustomSwitch = ({ value, onValueChange }: { value: boolean; onValueChange: (val: boolean) => void }) => {
  const thumbStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: withTiming(value ? 24 : 2, { duration: 200 }) }
      ]
    };
  });

  return (
    <TouchableOpacity 
      activeOpacity={1} 
      onPress={() => onValueChange(!value)}
      className={`w-11 h-6 rounded-full border-[2px] border-black justify-center ${value ? 'bg-black' : 'bg-white'}`}
    >
      <Animated.View 
        className={`w-[14px] h-[14px] rounded-full ${value ? 'bg-white' : 'bg-black'}`} 
        style={thumbStyle} 
      />
    </TouchableOpacity>
  );
};

export default function AddAddressScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const params = useLocalSearchParams();
  const isEdit = !!params.id;

  const [isDefault, setIsDefault] = useState(params.selected === "true");
  const [label, setLabel] = useState((params.label as string) || "Home");

  const [formValues, setFormValues] = useState([
    (params.name as string) || "",
    (params.phone as string) || "",
    (params.street as string) || "",
    (params.district as string) || "",
    (params.city as string) || "",
    (params.province as string) || "",
    (params.postalCode as string) || "",
    (params.country as string) || "",
  ]);

  const updateField = (index: number, value: string) => {
    const newValues = [...formValues];
    newValues[index] = value;
    setFormValues(newValues);
  };

  const fields = [
    { placeholder: t("full_name") },
    { placeholder: t("phone_number"), keyboardType: "phone-pad" },
    { placeholder: t("street_building") },
    { placeholder: t("district_label") },
    { placeholder: t("city_label") },
    { placeholder: t("province_label") },
    { placeholder: t("postal_code_label"), keyboardType: "numeric" },
    { placeholder: t("state_label") },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 pt-5 pb-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="flex-1 items-center mr-10">
          <Text className="font-lexend-bold text-xl text-black">
            {isEdit ? t("edit_address") : t("add_address")}
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-5">
        {/* Default Address Toggle */}
        <View className="flex-row items-center justify-between mt-6">
          <Text className="font-lexend text-sm text-black">
            {t('set_as_default')}
          </Text>
          <CustomSwitch
            value={isDefault}
            onValueChange={setIsDefault}
          />
        </View>

        {/* Label Selector */}
        <View className="flex-row items-center justify-between mt-8">
          <Text className="font-lexend text-sm text-black">{t('label_as')}</Text>
          <View className="flex-row gap-x-3">
            {["Home", "Work"].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setLabel(item)}
                className={`px-6 py-2 rounded-full border shadow-sm shadow-black ${
                  label === item
                    ? "bg-black border-gray-100"
                    : "bg-white border-gray-100"
                }`}
              >
                <Text
                  className={`font-lexend text-sm ${
                    label === item
                      ? "text-white font-lexend-bold"
                      : "text-black bg-white border-gray-100"
                  }`}
                >
                  {item === "Home" ? t("home_label") : t("work_label")}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Form Fields */}
        <View className="mt-10 space-y-4">
          {fields.map((field, index) => (
            <View
              key={index}
              className="bg-white border border-gray-100 rounded-full shadow-sm shadow-black pl-5 h-12 justify-center"
            >
              <TextInput
                placeholder={field.placeholder}
                value={formValues[index]}
                onChangeText={(text) => updateField(index, text)}
                placeholderTextColor="#D1D5DB"
                keyboardType={(field.keyboardType as any) || "default"}
                className="font-lexend text-xs text-black"
              />
            </View>
          ))}
        </View>

        <View className="h-10" />
      </ScrollView>

      {/* Footer */}
      <View className="px-5 pb-10 pt-4 bg-white">
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.back()}
          className="bg-black w-full py-4 rounded-full items-center justify-center shadow-xl shadow-gray-400"
        >
          <Text className="text-white font-lexend-bold text-lg">{t('submit')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
