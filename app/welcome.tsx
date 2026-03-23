import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient"; // Pastikan sudah install: npx expo install expo-linear-gradient

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1">
      <ImageBackground
        source={require("../assets/images/welcome_img.png")}
        className="flex-1"
        resizeMode="cover"
      >
        <StatusBar style="light" />

        {/* Gunakan Gradasi agar terlihat lebih premium */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.5)", "rgba(0,0,0,0.8)"]}
          className="flex-1 justify-end"
        >
          {/* Content */}
          <View className="p-8 pb-12 w-full">
            <Text className="text-white text-3xl font-lexend mb-1">
              Welcome to
            </Text>

            <Image
              source={require("../assets/images/Logo_Lovelle_white.png")}
              style={{ width: 150, height: 150 }} 
              className="mb-6 self-start -ml-2"
              resizeMode="contain"
            />

            <Text className="text-gray-300 text-base font-lexend mb-10 leading-6 max-w-[90%]">
              You Deserve To Be Elegant and Princessy Whenever You Want
            </Text>

            {/* Buttons Row */}
            <View className="flex-row justify-between mb-4">
              <TouchableOpacity
                className="flex-1 bg-white items-center justify-center py-4 rounded-full mr-2 shadow-md"
                onPress={() => router.push("/signup")}
                activeOpacity={0.8}
              >
                <Text className="text-black font-lexend-bold text-lg">
                  Sign Up
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 bg-transparent border-2 border-white items-center justify-center py-4 rounded-full ml-2"
                onPress={() => router.push("/signin")}
                activeOpacity={0.7}
              >
                <Text className="text-white font-lexend-bold text-lg">
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}
