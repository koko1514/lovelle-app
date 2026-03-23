import { useEffect } from "react";
import { View, Text, Image } from "react-native";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/welcome");
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Image 
        source={require("../assets/images/Logo_Lovelle.png")} 
        style={{ width: 200, height: 200 }}
        resizeMode="contain"
      />
    </View>
  );
}
