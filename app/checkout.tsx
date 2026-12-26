import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import React, { useState, useEffect, useRef } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
  BackHandler,
  Keyboard,
  Platform,
  Modal,
  ActivityIndicator,
} from "react-native";
import { BlurView } from "expo-blur";
import Animated, {
  FadeInDown,
  FadeInRight,
  FadeInLeft,
  FadeInUp,
  FadeOutDown,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
  FadeOutUp,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";
import { CartItem, getItemsTotal, useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";

export default function CheckoutScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { t } = useLanguage();
  const { selectedItems, removeItems } = useCart();
  const { addOrder } = useOrders();
  const [selectedAddress, setSelectedAddress] = useState<any>(null);

  // Only the items ticked in the cart are ordered. Once the order is placed they
  // leave the cart, so keep them here to go on showing them behind the popup.
  const [placedItems, setPlacedItems] = useState<CartItem[] | null>(null);
  const orderItems = placedItems ?? selectedItems;
  const itemsTotal = getItemsTotal(orderItems);

  useEffect(() => {
    if (params.address) {
      try {
        setSelectedAddress(JSON.parse(params.address as string));
      } catch (e) {
        console.error("Failed to parse address", e);
      }
    }
  }, [params.address]);

  const scrollViewRef = useRef<ScrollView>(null);
  const [discountCode, setDiscountCode] = useState("");
  const [currentStep, setCurrentStep] = useState<"Details" | "Payment" | "Complete">(
    "Details",
  );
  const [selectedMethod, setSelectedMethod] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleCardNumberChange = (text: string) => {
    let formatted = text.replace(/[^0-9]/g, "");
    formatted = formatted.match(/.{1,4}/g)?.join(" ") || "";
    setCardNumber(formatted);
  };

  const handlePlaceOrder = () => {
    setCurrentStep("Complete");
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccessModal(true);
      // Payment is simulated: record the order and take its items out of the cart
      setPlacedItems(orderItems);
      addOrder(orderItems, grandTotal);
      removeItems(orderItems.map((item) => item.id));
    }, 2000);
  };

  const handleExpiryChange = (text: string) => {
    let formatted = text.replace(/[^0-9]/g, "");
    if (formatted.length > 2) {
      formatted = formatted.slice(0, 2) + " / " + formatted.slice(2, 4);
    }
    setCardExpiry(formatted);
  };

  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () =>
      setIsKeyboardVisible(true),
    );
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () =>
      setIsKeyboardVisible(false),
    );

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (currentStep === "Payment" || currentStep === "Complete") {
      scrollViewRef.current?.scrollTo({ x: SCREEN_WIDTH, animated: true });
    } else {
      scrollViewRef.current?.scrollTo({ x: 0, animated: true });
    }
  }, [currentStep]);

  // Intercept hardware back button on Android
  useEffect(() => {
    const onBackPress = () => {
      if (currentStep === "Payment") {
        setCurrentStep("Details");
        return true; // Prevent default behavior (going back to previous screen)
      }
      return false; // Let default behavior happen (go back to cart)
    };

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress,
    );

    return () => {
      subscription.remove();
    };
  }, [currentStep]);

  const canContinue =
    currentStep === "Details"
      ? orderItems.length > 0 && !!selectedAddress
      : !!selectedMethod;

  const shippingFee = 5;
  const grandTotal = itemsTotal + shippingFee;

  const steps = [
    { id: 1, label: t("details"), active: true },
    {
      id: 2,
      label: t("payment"),
      active: currentStep === "Payment" || currentStep === "Complete",
    },
    { id: 3, label: t("complete"), active: currentStep === "Complete" },
  ];

  const progress = useSharedValue(0);

  useEffect(() => {
    let target = 0;
    if (currentStep === "Payment") target = 1;
    if (currentStep === "Complete") target = 2;
    progress.value = withTiming(target, {
      duration: 800,
    });
  }, [currentStep]);

  // Line 1 (Step 1 to 2)
  const lineStyle1 = useAnimatedStyle(() => ({
    width: `${Math.min(Math.max(progress.value, 0), 1) * 100}%`,
  }));

  // Line 2 (Step 2 to 3)
  const lineStyle2 = useAnimatedStyle(() => ({
    width: `${Math.min(Math.max(progress.value - 1, 0), 1) * 100}%`,
  }));

  // Circle 2 (Payment)
  const circleStyle2 = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0.6, 1],
      ["#ffffff", "#000000"],
    ),
    borderColor: interpolateColor(
      progress.value,
      [0.6, 1],
      ["#e5e7eb", "#000000"],
    ),
  }));

  const textStyle2 = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0.6, 1], ["#000000", "#ffffff"]),
  }));

  const labelStyle2 = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [0.6, 1], ["#d1d5db", "#000000"]),
  }));

  // Circle 3 (Complete)
  const circleStyle3 = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [1.6, 2],
      ["#ffffff", "#000000"],
    ),
    borderColor: interpolateColor(
      progress.value,
      [1.6, 2],
      ["#e5e7eb", "#000000"],
    ),
  }));

  const textStyle3 = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [1.6, 2], ["#000000", "#ffffff"]),
  }));

  const labelStyle3 = useAnimatedStyle(() => ({
    color: interpolateColor(progress.value, [1.6, 2], ["#d1d5db", "#000000"]),
  }));

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 pt-5 pb-4">
        <TouchableOpacity
          onPress={() => {
            if (isLoading) return;
            if (currentStep === "Payment") {
              setCurrentStep("Details");
            } else {
              router.back();
            }
          }}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="flex-1 items-center mr-10">
          <Text className="font-lexend-bold text-xl text-black">
            {t("checkout")}
          </Text>
        </View>
      </View>

      {/* Step Indicator (Fixed) */}
      <View className="flex-row items-start justify-between mt-6 px-7 pb-4 border-b border-gray-50">
        {steps.map((step, index) => {
          const isStep2 = index === 1;
          const isStep3 = index === 2;

          return (
            <React.Fragment key={step.id}>
              <View className="items-center">
                {isStep2 ? (
                  <Animated.View
                    className="w-8 h-8 rounded-full items-center justify-center border-2"
                    style={circleStyle2}
                  >
                    <Animated.Text
                      className="font-lexend-bold text-xs"
                      style={textStyle2}
                    >
                      {step.id}
                    </Animated.Text>
                  </Animated.View>
                ) : isStep3 ? (
                  <Animated.View
                    className="w-8 h-8 rounded-full items-center justify-center border-2"
                    style={circleStyle3}
                  >
                    <Animated.Text
                      className="font-lexend-bold text-xs"
                      style={textStyle3}
                    >
                      {step.id}
                    </Animated.Text>
                  </Animated.View>
                ) : (
                  <View
                    className={`w-8 h-8 rounded-full items-center justify-center border-2 ${
                      step.active
                        ? "bg-black border-black"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    <Text
                      className={`font-lexend-bold text-xs ${
                        step.active ? "text-white" : "text-black"
                      }`}
                    >
                      {step.id}
                    </Text>
                  </View>
                )}

                {isStep2 ? (
                  <Animated.Text
                    className="font-lexend-bold text-[10px] mt-2"
                    style={labelStyle2}
                  >
                    {step.label}
                  </Animated.Text>
                ) : isStep3 ? (
                  <Animated.Text
                    className="font-lexend-bold text-[10px] mt-2"
                    style={labelStyle3}
                  >
                    {step.label}
                  </Animated.Text>
                ) : (
                  <Text
                    className={`font-lexend text-[10px] mt-2 ${
                      step.active
                        ? "text-black font-lexend-bold"
                        : "text-gray-300"
                    }`}
                  >
                    {step.label}
                  </Text>
                )}
              </View>

              {index < steps.length - 1 && (
                <View className="flex-1 h-[2px] mt-4 mx-1 bg-gray-200 overflow-hidden">
                  <Animated.View
                    className="h-full bg-black"
                    style={index === 0 ? lineStyle1 : lineStyle2}
                  />
                </View>
              )}
            </React.Fragment>
          );
        })}
      </View>

      <View className="flex-1">
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          className="flex-1"
        >
          {/* Details ScrollView */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ width: SCREEN_WIDTH }}
            className="px-5 pt-4"
          >
            {/* Address Section */}
            <View>
              <Text className="font-lexend-bold text-xl text-black mb-4">
                {t("address")}
              </Text>

              {selectedAddress ? (
                <TouchableOpacity
                  onPress={() =>
                    router.replace({
                      pathname: "/address",
                      params: {
                        from: "checkout",
                        address: JSON.stringify(selectedAddress),
                      },
                    })
                  }
                  activeOpacity={0.9}
                  className="bg-white border border-gray-100 rounded-[24px] p-6 mb-6 shadow-sm shadow-black"
                >
                  <View className="flex-row justify-between items-center mb-4">
                    <Text className="font-lexend-bold text-sm text-black">
                      {selectedAddress.label || t("home_label")}
                    </Text>
                    <Text className="font-lexend text-xs text-gray-300">
                      {t("edit")}
                    </Text>
                  </View>

                  <Text className="font-lexend-bold text-sm text-black mb-2">
                    {selectedAddress.name || "Gabriela Jocelyn"}
                    {"\n"}
                    <Text className="font-lexend text-xs text-gray-500">
                      {selectedAddress.phone || "(+62) 8123456789"}
                    </Text>
                  </Text>

                  <Text className="font-lexend text-sm text-black leading-5">
                    {selectedAddress.street || "Jalan Lavender Blok A1 No. 12"}
                  </Text>
                  <Text className="font-lexend text-sm text-black leading-5">
                    {selectedAddress.city ||
                      "Aurora Residence, Bandung 40123 Jawa Barat"}
                  </Text>
                  <Text className="font-lexend text-sm text-black mt-4">
                    {selectedAddress.country || "Indonesia"}
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() =>
                    router.replace({
                      pathname: "/address",
                      params: { from: "checkout" },
                    })
                  }
                  activeOpacity={0.8}
                  className="bg-white border border-gray-100 rounded-full h-14 justify-center px-6 mb-6 shadow-sm shadow-black"
                >
                  <Text className="font-lexend text-gray-400 text-sm">
                    Please enter your address here..
                  </Text>
                </TouchableOpacity>
              )}

              {selectedAddress && (
                <>
                  {/* Decorative vertical line */}
                  <View className="items-center -mt-6">
                    <View className="w-[1px] h-6 bg-gray-100" />
                  </View>

                  {/* Estimated Arrival Row */}
                  <View className="bg-black rounded-full h-12 flex-row items-center justify-between px-6 mb-8 shadow-sm shadow-black">
                    <Text className="font-lexend text-xs text-white">
                      {t("estimated_arrival")}
                    </Text>
                    <Text className="font-lexend-bold text-xs text-white">
                      2-3 {t("days")}
                    </Text>
                  </View>
                </>
              )}
            </View>

            {/* Order Items */}
            <View className="mt-5 space-y-6">
              {orderItems.map((item, index) => (
                <Animated.View
                  key={item.id}
                  entering={FadeInDown.delay(index * 100).duration(400)}
                  className="flex-row items-center"
                >
                  <View className="w-20 h-20 bg-gray-100 rounded-2xl overflow-hidden mr-4 shadow-sm shadow-black/10">
                    {(() => {
                      const currentScale =
                        orderItems.find((i) => i.id === item.id)
                          ?.scale || 1;
                      return (
                        <Image
                          source={item.image}
                          className="w-full h-full"
                          resizeMode="contain"
                          style={{
                            transformOrigin: "top",
                            transform: [{ scale: currentScale }],
                          }}
                        />
                      );
                    })()}
                  </View>
                  <View className="flex-1 py-1">
                    <Text className="font-lexend-bold text-sm text-black">
                      {item.title}
                    </Text>
                    <Text className="font-lexend text-[10px] text-gray-400 mt-1">
                      {item.variant}
                    </Text>
                    <View className="flex-row justify-between items-end mt-2">
                      <Text className="font-lexend-bold text-sm text-black">
                        {item.price}
                      </Text>
                      <Text className="font-lexend text-xs text-gray-300">
                        x{item.quantity}
                      </Text>
                    </View>
                  </View>
                </Animated.View>
              ))}
            </View>

            {/* Discount Section */}
            <View className="flex-row mt-10 mb-8 gap-x-3">
              <View className="flex-1 bg-white border border-gray-100 rounded-full shadow-sm shadow-black pl-5 h-12 justify-center">
                <TextInput
                  placeholder={t("discount_placeholder")}
                  value={discountCode}
                  onChangeText={setDiscountCode}
                  placeholderTextColor="#D1D5DB"
                  className="font-lexend text-[10px] text-black"
                />
              </View>
              <TouchableOpacity className="bg-black px-8 h-12 rounded-full items-center justify-center">
                <Text className="text-white font-lexend-bold text-xs">
                  {t("apply")}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Add bottom padding to ScrollView so content isn't hidden behind the fixed bill */}
            <View className="h-4" />
          </ScrollView>

          {/* Payment ScrollView */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ width: SCREEN_WIDTH }}
            className="px-5 pt-4"
          >
            <Text className="font-lexend-bold text-xl text-black mb-6">
              {t("payment_method")}
            </Text>

            {/* PayPal Option */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                setSelectedMethod(selectedMethod === "PayPal" ? "" : "PayPal")
              }
              className={`flex-row items-center justify-between p-5 rounded-[16px] mb-4 border shadow-sm shadow-black ${
                selectedMethod === "PayPal"
                  ? "border-black bg-white"
                  : "border-gray-200 bg-white"
              }`}
            >
              <View className="flex-row items-center gap-x-4">
                <View
                  className={`w-5 h-5 rounded-full border-2 items-center justify-center shadow-sm shadow-black ${selectedMethod === "PayPal" ? "border-black" : "border-gray-200"}`}
                >
                  {selectedMethod === "PayPal" && (
                    <View className="w-2.5 h-2.5 rounded-full bg-black" />
                  )}
                </View>
                <Text className="font-lexend text-xs text-black">PayPal</Text>
              </View>
              <Image
                source={require("../assets/images/paypal.png")}
                className="w-16 h-5"
                resizeMode="contain"
                style={{ transform: [{ scale: 2.5 }] }}
              />
            </TouchableOpacity>

            {/* Credit Card Option */}
            <View className="mb-4">
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  setSelectedMethod(
                    selectedMethod === "Credit Card" ? "" : "Credit Card",
                  )
                }
                style={{ zIndex: 2 }}
                className={`flex-row items-center justify-between p-5 rounded-[16px] border shadow-sm shadow-black ${
                  selectedMethod === "Credit Card"
                    ? "border-black bg-white"
                    : "border-gray-200 bg-white"
                }`}
              >
                <View className="flex-row items-center gap-x-4">
                  <View
                    className={`w-5 h-5 rounded-full border-2 items-center justify-center shadow-sm shadow-black ${selectedMethod === "Credit Card" ? "border-black" : "border-gray-200"}`}
                  >
                    {selectedMethod === "Credit Card" && (
                      <View className="w-2.5 h-2.5 rounded-full bg-black" />
                    )}
                  </View>
                  <Text className="font-lexend text-xs text-black">
                    {t("payment")} Card
                  </Text>
                </View>
                <View className="flex-row gap-x-2 items-center">
                  <View className="border border-gray-200 rounded px-1.5 py-0.5 bg-white justify-center">
                    <Image
                      source={require("../assets/images/visa.png")}
                      className="w-7 h-3.5"
                      resizeMode="contain"
                      style={{ transform: [{ scale: 1.1 }] }}
                    />
                  </View>
                  <View className="border border-gray-200 rounded px-1.5 py-0.5 bg-white justify-center">
                    <Image
                      source={require("../assets/images/mastercard.png")}
                      className="w-7 h-3.5"
                      resizeMode="contain"
                      style={{ transform: [{ scale: 1.8 }] }}
                    />
                  </View>
                  <View className="border border-gray-200 rounded px-1.5 py-0.5 bg-white justify-center">
                    <Image
                      source={require("../assets/images/amex.png")}
                      className="w-7 h-3.5"
                      resizeMode="contain"
                      style={{ transform: [{ scale: 2.5 }] }}
                    />
                  </View>
                  <View className="border border-gray-200 rounded px-1.5 py-0.5 bg-white h-5 justify-center">
                    <Text className="text-[8px] font-lexend text-gray-500">
                      +3
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              {selectedMethod === "Credit Card" && (
                <Animated.View
                  entering={FadeInUp.duration(400)}
                  exiting={FadeOutUp.duration(300)}
                  style={{ zIndex: 1 }}
                  className="bg-white border-x border-b border-gray-100 rounded-b-[24px] p-5 -mt-6 pt-10 shadow-sm shadow-black"
                >
                  <View className="space-y-2.5">
                    {/* Card Number */}
                    <View className="bg-gray-50 border border-gray-100 rounded-[12px] px-3 py-2">
                      <TextInput
                        placeholder="Card Number"
                        placeholderTextColor="#9CA3AF"
                        className="font-lexend text-xs text-black"
                        keyboardType="numeric"
                        value={cardNumber}
                        onChangeText={handleCardNumberChange}
                        maxLength={19}
                      />
                    </View>

                    {/* Expiry and CVV */}
                    <View className="flex-row gap-x-3">
                      <View className="flex-[2] bg-gray-50 border border-gray-100 rounded-[12px] px-3 py-2">
                        <TextInput
                          placeholder="Exp. Date (MM / YY)"
                          placeholderTextColor="#9CA3AF"
                          className="font-lexend text-xs text-black"
                          keyboardType="numeric"
                          value={cardExpiry}
                          onChangeText={handleExpiryChange}
                          maxLength={7}
                        />
                      </View>
                      <View className="flex-row flex-1 bg-gray-50 border border-gray-100 rounded-[12px] px-3 py-2 items-center justify-between">
                        <TextInput
                          placeholder="CVV"
                          placeholderTextColor="#9CA3AF"
                          className="font-lexend text-xs text-black flex-1"
                          keyboardType="numeric"
                          maxLength={3}
                        />
                        <Ionicons
                          name="help-circle-outline"
                          size={16}
                          color="#9CA3AF"
                        />
                      </View>
                    </View>

                    {/* Name on Card */}
                    <View className="bg-gray-50 border border-gray-100 rounded-[12px] px-3 py-2">
                      <TextInput
                        placeholder="Name on Card"
                        placeholderTextColor="#9CA3AF"
                        className="font-lexend text-xs text-black"
                      />
                    </View>
                  </View>
                </Animated.View>
              )}
            </View>

            <View className="h-4" />
          </ScrollView>
        </ScrollView>
      </View>

      {/* Fixed Bottom Shopping Bill */}
      {!isKeyboardVisible && (
        <View
          className="bg-white px-8 pt-6 pb-4 rounded-t-[32px] border-t border-gray-100"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -10 },
            shadowOpacity: 0.05,
            shadowRadius: 20,
            elevation: 15,
          }}
        >
          <Text className="font-lexend-bold text-xl text-black mb-3">
            {t("shopping_bill")}
          </Text>

          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text className="font-lexend text-xs text-gray-400">
                {t("shipping_fee")}
              </Text>
              <Text className="font-lexend-bold text-xs text-black">
                ${shippingFee}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="font-lexend text-xs text-gray-400">
                {t("price_total")} {orderItems.length} {orderItems.length > 1 ? 'Items' : 'Item'}
              </Text>
              <Text className="font-lexend-bold text-xs text-black">
                ${itemsTotal.toLocaleString()}
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between items-center mt-5 mb-5">
            <Text className="font-lexend-bold text-xl text-black uppercase tracking-widest">
              {t("total")}
            </Text>
            <Text className="font-lexend-bold text-xl text-black">
              ${grandTotal.toLocaleString()}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => {
              if (currentStep === "Details") {
                setCurrentStep("Payment");
              } else {
                handlePlaceOrder();
              }
            }}
            className={`${canContinue ? "bg-black" : "bg-gray-300"} w-full py-4 rounded-full items-center justify-center shadow-lg shadow-gray-400 mb-2`}
            disabled={!canContinue}
          >
            <Text className="text-white font-lexend-bold text-lg">
              {currentStep === "Details" ? t("next") : t("place_order")}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Blur Loading Overlay */}
      <Modal visible={isLoading} transparent={true} animationType="fade">
        <BlurView
          intensity={50}
          tint="light"
          className="flex-1 items-center justify-center"
        >
          <View className="bg-white/80 p-8 rounded-3xl items-center justify-center shadow-xl">
            <ActivityIndicator size="large" color="#000" />
            <Text className="font-lexend-bold mt-4 text-black">
              {t("processing_order")}
            </Text>
          </View>
        </BlurView>
      </Modal>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View className="flex-1 items-center justify-center bg-black/50 px-6">
          <Animated.View
            entering={FadeInDown.duration(600)}
            className="bg-white w-full rounded-[40px] p-10 items-center shadow-2xl"
          >
            {/* Checkmark Circle */}
            <View className="w-24 h-24 rounded-full border-4 border-black items-center justify-center mb-8">
              <Ionicons name="checkmark" size={50} color="black" />
            </View>

            <Text className="font-lexend text-gray-500 text-lg text-center leading-8 mb-10 px-4">
              {t("order_confirmed")}
            </Text>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                setShowSuccessModal(false);
                router.replace("/home");
              }}
              className="bg-black w-full py-4 rounded-full items-center justify-center shadow-lg"
            >
              <Text className="text-white font-lexend-bold text-lg">
                {t("continue")}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
