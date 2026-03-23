import { useEffect } from "react";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Navigate to the welcome screen after 2 seconds
      router.push("/welcome");
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-5xl font-serif italic text-black font-medium tracking-wide">
        Lovelle
      </Text>
    </View>
  );
}
