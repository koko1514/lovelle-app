import { View, Text, TouchableOpacity, TextInput, Dimensions, KeyboardTypeOptions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function TrackOrderFormScreen() {
  const router = useRouter();

  const CustomInput = ({ placeholder, keyboardType = "default" }: { placeholder: string, keyboardType?: KeyboardTypeOptions }) => (
    <View className="bg-white border border-gray-100 rounded-xl py-2 px-5 mb-5 shadow-md shadow-black">
      <TextInput 
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={keyboardType}
        className="font-lexend text-xs text-black h-10"
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-5 pt-5 pb-4 flex-row items-center justify-between">
        <TouchableOpacity 
          onPress={() => router.back()}
          className="w-12 h-12 bg-white rounded-full items-center justify-center shadow-lg shadow-gray-300"
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        
        <Text className="font-lexend-bold text-xl text-black">Lovelle</Text>
        
        <View className="w-12" />
      </View>

      <View className="flex-1 px-8 pt-5">
        <Text className="font-lexend text-sm text-center text-black mb-12">
          Please provide your information.
        </Text>

        <CustomInput placeholder="Order Number" keyboardType="numeric" />
        <CustomInput placeholder="Email Address" keyboardType="email-address" />
      </View>

      {/* Fixed Bottom Button */}
      <View className="px-5 pb-10">
        <TouchableOpacity 
          className="bg-black py-5 rounded-full shadow-lg shadow-black/20"
          activeOpacity={0.9}
          onPress={() => router.replace("/chat-detail?flowId=track-result")}
        >
          <Text className="text-white font-lexend-bold text-base text-center tracking-widest">
            Track My Order
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
