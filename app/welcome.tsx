import { View, Text, ImageBackground, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956",
      }}
      className="flex-1 justify-end"
      resizeMode="cover"
    >
      <StatusBar style="light" />

      {/* Dark overlay for readability */}
      <View className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <View className="p-8 pb-12 w-full z-10">
        <Text className="text-white text-3xl font-bold mb-1">Welcome to</Text>
        <Text className="text-white text-6xl font-serif italic mb-4">
          Lovelle
        </Text>

        <Text className="text-gray-200 text-base mb-10 leading-6 max-w-[90%]">
          You Deserve To Be Elegant and Princessy Whenever You Want
        </Text>

        {/* Buttons Row */}
        <View className="flex-row justify-between mb-4">
          <TouchableOpacity
            className="flex-1 bg-white items-center justify-center py-4 rounded-full mr-3 shadow-md"
            onPress={() => router.push("/signup")}
          >
            <Text className="text-black font-bold text-lg">Sign Up</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-1 bg-transparent border-2 border-white items-center justify-center py-4 rounded-full ml-3"
            onPress={() => router.push("/signin")}
          >
            <Text className="text-white font-bold text-lg">Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}
