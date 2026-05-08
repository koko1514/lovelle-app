import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import { BlurView } from "expo-blur";
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withTiming, 
  interpolateColor 
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";

const CustomToggle = ({ value, onValueChange }: { value: boolean; onValueChange: (v: boolean) => void }) => {
  const translateX = useSharedValue(value ? 24 : 0);
  const progress = useSharedValue(value ? 1 : 0);

  React.useEffect(() => {
    translateX.value = withTiming(value ? 24 : 0, { duration: 300 });
    progress.value = withTiming(value ? 1 : 0, { duration: 300 });
  }, [value]);

  const animatedKnobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const animatedContainerStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ["#e5e7eb", "#000000"]
    ),
  }));

  return (
    <TouchableOpacity 
      activeOpacity={1}
      onPress={() => onValueChange(!value)}
    >
      <Animated.View 
        style={animatedContainerStyle}
        className="w-14 h-8 rounded-full p-1"
      >
        <Animated.View 
          style={animatedKnobStyle}
          className="w-6 h-6 rounded-full bg-white shadow-sm"
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const otherLanguages = [
  "Chinese",
  "French",
  "German",
  "Japanese",
  "Korean",
  "Spanish",
  "Thai",
  "Vietnamese",
];

export default function SettingsScreen() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const [isOtherLangVisible, setIsOtherLangVisible] = useState(false);
  const [selectedOtherLang, setSelectedOtherLang] = useState<string | null>(null);
  
  const [notifications, setNotifications] = useState({
    app: true,
    email: true,
    sms: false,
    whatsapp: false
  });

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
          <Text className="font-lexend-bold text-xl text-black">{t('settings')}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-4">
        
        {/* Notifikasi Section */}
        <Text className="font-lexend-bold text-sm text-black mb-4">{t('notification_settings')}</Text>
        <View 
          className="bg-white rounded-[32px] p-6 border border-gray-50 mb-8"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.05,
            shadowRadius: 20,
            elevation: 5,
          }}
        >
          {[
            { id: 'app', title: t('push_notifications') },
            { id: 'email', title: t('email_notifications') },
            { id: 'sms', title: t('sms_notifications') },
            { id: 'whatsapp', title: t('whatsapp_notifications') }
          ].map((item, index) => (
            <View 
              key={item.id} 
              className={`flex-row items-center justify-between h-[44px] ${index !== 3 ? 'border-b border-gray-50' : ''}`}
            >
              <Text className="font-lexend text-xs text-black">{item.title}</Text>
              <CustomToggle 
                value={notifications[item.id as keyof typeof notifications]} 
                onValueChange={(val) => setNotifications(prev => ({ ...prev, [item.id]: val }))}
              />
            </View>
          ))}
        </View>

        {/* Bahasa Section */}
        <Text className="font-lexend-bold text-sm text-black mb-4">{t('language')}</Text>
        <View 
          className="bg-white rounded-[32px] p-6 border border-gray-50 mb-8"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.05,
            shadowRadius: 20,
            elevation: 5,
          }}
        >
          {['Bahasa Indonesia', 'English'].map((lang, index) => (
            <TouchableOpacity 
              key={lang}
              activeOpacity={0.7}
              onPress={() => {
                setLanguage(lang as any);
                setSelectedOtherLang(null);
              }}
              className={`flex-row items-center justify-between h-[44px] border-b border-gray-50`}
            >
              <Text className="font-lexend text-xs text-black">{lang}</Text>
              {language === lang && !selectedOtherLang && (
                <Ionicons name="checkmark" size={20} color="black" />
              )}
            </TouchableOpacity>
          ))}
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => setIsOtherLangVisible(true)}
            className={`flex-row items-center justify-between h-[44px]`}
          >
            <Text className="font-lexend text-xs text-black">{t('other_languages')}</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </TouchableOpacity>
        </View>

        {/* Keamanan Section */}
        <Text className="font-lexend-bold text-sm text-black mb-4">{t('security')}</Text>
        <View 
          className="bg-white rounded-[40px] p-6 border border-gray-50 mb-10"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.05,
            shadowRadius: 20,
            elevation: 5,
          }}
        >
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: "/forgot-password", params: { from: "settings" } })}
            className="flex-row items-center justify-between"
          >
            <Text className="font-lexend text-xs text-black">{t('change_password')}</Text>
            <Ionicons name="chevron-forward" size={20} color="black" />
          </TouchableOpacity>
        </View>

        <View className="h-10" />
      </ScrollView>

      {/* Other Languages Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isOtherLangVisible}
        onRequestClose={() => setIsOtherLangVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsOtherLangVisible(false)}>
          <View className="flex-1 justify-end">
            {/* Backdrop Visuals */}
            <View className="absolute inset-0">
              <BlurView intensity={30} tint="dark" className="flex-1" />
              <View className="absolute inset-0 bg-black/30" />
            </View>

            {/* Modal Content */}
            <TouchableWithoutFeedback onPress={(e) => {}}>
              <View 
                className="bg-white rounded-t-[32px] px-6 pt-8 pb-8 shadow-2xl"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: -10 },
                  shadowOpacity: 0.1,
                  shadowRadius: 20,
                  elevation: 20,
                }}
              >
                <View className="flex-row justify-between items-center mb-6">
                  <Text className="font-lexend-bold text-lg text-black">{t('other_languages')}</Text>
                  <TouchableOpacity 
                    onPress={() => setIsOtherLangVisible(false)}
                    className="w-10 h-10 items-center justify-center bg-gray-50 rounded-full"
                  >
                    <Ionicons name="close" size={24} color="black" />
                  </TouchableOpacity>
                </View>

                <ScrollView 
                  showsVerticalScrollIndicator={false} 
                  className="max-h-[280px]"
                >
                  {otherLanguages.map((lang, index) => (
                    <TouchableOpacity
                      key={lang}
                      activeOpacity={0.7}
                      onPress={() => setSelectedOtherLang(lang)}
                      className={`flex-row items-center justify-between py-4 ${index !== otherLanguages.length - 1 ? 'border-b border-gray-50' : ''}`}
                    >
                      <Text className="font-lexend text-xs text-black">{lang}</Text>
                      {selectedOtherLang === lang && (
                        <Ionicons name="checkmark" size={18} color="black" />
                      )}
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}
