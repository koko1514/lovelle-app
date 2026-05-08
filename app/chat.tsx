import React from "react";
import { View, Text, TouchableOpacity, Dimensions, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { height } = Dimensions.get("window");

export default function ChatScreen() {
  const { t } = useLanguage();
  const router = useRouter();

  const InstantButton = ({ title, onPress }: { title: string, onPress?: () => void }) => (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.8}
      className="bg-white rounded-2xl py-3.5 px-2 mb-3 border border-gray-100 flex-1 mx-1.5 h-12 items-center justify-center shadow-md shadow-black"
      style={{
        elevation: 2,
      }}
    >
      <Text numberOfLines={1} className="font-lexend text-[11px] text-black text-center">{title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-5 pt-5 pb-4 flex-row items-center justify-between">
        <View className="w-10" />
        <Text className="font-lexend-bold text-xl text-black">Lovelle</Text>
        <View className="w-10" />
      </View>

      {/* Main Content */}
      <View className="flex-1 items-center justify-center -mt-15">
        <Text style={{ fontSize: 70 }} className="mb-8">👋</Text>
        <Text className="font-lexend text-xl text-center px-10 leading-8 text-black">
          Hello Lovely, message us with any questions.
        </Text>
      </View>

      {/* Bottom Card */}
      <View 
        className="bg-white rounded-t-[32px] px-8 pt-10 pb-28 border-t border-gray-100"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -10 },
          shadowOpacity: 0.1,
          shadowRadius: 20,
          elevation: 10,
        }}
      >
        <View className="flex-row items-center justify-center mb-8">
          <Text className="text-lg">✨</Text>
          <Text className="font-lexend-bold text-base mx-3 text-black">Instant Answer</Text>
          <Text className="text-lg">✨</Text>
        </View>

        {/* Buttons Grid */}
        <View>
          <View className="flex-row -mx-1.5">
            <InstantButton 
              title="Track my order" 
              onPress={() => router.push("/chat-detail?flowId=track-order")}
            />
            <InstantButton 
              title="Where do we ship?" 
              onPress={() => router.push("/chat-detail?flowId=shipping-info")}
            />
          </View>
          <View className="flex-row -mx-1.5">
            <InstantButton 
              title="How to return?" 
              onPress={() => router.push("/chat-detail?flowId=return-info")}
            />
            <InstantButton 
              title="Delivery details" 
              onPress={() => router.push("/chat-detail?flowId=delivery-info")}
            />
          </View>
        </View>

        {/* Main Return to Chat Button */}
        <TouchableOpacity 
          className="bg-black flex-row items-center justify-center py-4 rounded-2xl mt-4 shadow-lg shadow-black"
          activeOpacity={0.9}
          onPress={() => router.push("/chat-detail")}
        >
          <Text className="text-white font-lexend-bold text-base mr-2">Return to Chat</Text>
          <Ionicons name="chatbubble-ellipses" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
