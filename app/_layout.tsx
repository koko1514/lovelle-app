import { Stack, usePathname } from "expo-router";
import { NativeWindStyleSheet } from "nativewind";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import {
  useFonts,
  LexendExa_400Regular,
  LexendExa_700Bold,
} from "@expo-google-fonts/lexend-exa";
import { SafeAreaProvider } from "react-native-safe-area-context";
import BottomNav from "../components/BottomNav";

import { LanguageProvider, useLanguage } from "../context/LanguageContext";
import { WishlistProvider } from "../context/WishlistContext";
import { CartProvider } from "../context/CartContext";
import { OrderProvider } from "../context/OrderContext";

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
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <LanguageProvider>
      <WishlistProvider>
        <CartProvider>
          <OrderProvider>
            <SafeAreaProvider>
              <RootLayoutContent />
            </SafeAreaProvider>
          </OrderProvider>
        </CartProvider>
      </WishlistProvider>
    </LanguageProvider>
  );
}

function RootLayoutContent() {
  const pathname = usePathname();
  const { hideBottomNav } = useLanguage();
  const showBottomNav =
    ["/home", "/chat", "/favorites", "/profile"].includes(pathname) &&
    !hideBottomNav;

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="signin" />
        <Stack.Screen
          name="forgot-password"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="verify-otp"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="new-password"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="home"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="all-dresses"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="search"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="add-address"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="address"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="checkout"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="cart"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="chat"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="favorites"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="notifications"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="support"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="profile"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="product-detail"
          options={{
            animation: "slide_from_right",
          }}
        />
        <Stack.Screen
          name="chat-detail"
          options={{
            animation: "slide_from_right",
          }}
        />
        <Stack.Screen
          name="track-order-form"
          options={{
            animation: "slide_from_bottom",
          }}
        />
      </Stack>
      {showBottomNav && <BottomNav />}
    </>
  );
}
