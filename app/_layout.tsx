import { Stack } from "expo-router";
import { NativeWindStyleSheet } from "nativewind";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import {
  useFonts,
  LexendExa_400Regular,
  LexendExa_700Bold,
} from "@expo-google-fonts/lexend-exa";
import { SafeAreaProvider } from "react-native-safe-area-context";

// Agar Tailwind jalan di Web/Localhost
NativeWindStyleSheet.setOutput({
  default: "native",
});

// Tahan Splash Screen asli Expo sampai font & resource siap
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Lexend-Regular": LexendExa_400Regular,
    "Lexend-Bold": LexendExa_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      // Sembunyikan Splash Screen setelah font selesai dimuat
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  // Jika font belum siap, jangan tampilkan apa-apa dulu
  if (!loaded && !error) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="signin" />
      </Stack>
    </SafeAreaProvider>
  );
}
