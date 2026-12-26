import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { cartItems, updateQuantity, toggleSelect, removeItem, selectedItems, total } = useCart();

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 pt-5 pb-4 border-b border-gray-50">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="flex-1 items-center mr-10">
          <Text className="font-lexend-bold text-xl text-black">{t('your_cart')}</Text>
        </View>
      </View>

      {cartItems.length === 0 ? (
        <View className="flex-1 items-center justify-center px-10 pb-20">
          <View className="w-24 h-24 rounded-full border-2 border-gray-200 items-center justify-center mb-6">
            <Feather name="shopping-bag" size={40} color="#E5E7EB" />
          </View>
          <Text className="font-lexend text-sm text-gray-300 text-center">
            {t('cart_empty') || "Your cart is currently empty"}
          </Text>
          <TouchableOpacity 
            onPress={() => router.push("/home")}
            className="mt-8 bg-black px-10 py-4 rounded-full"
          >
            <Text className="text-white font-lexend-bold text-sm uppercase tracking-widest">{t('shop_now') || "Shop Now"}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1 px-5 pt-4"
          >
            {cartItems.map((item, index) => (
              <Animated.View
                key={item.id}
                entering={FadeInDown.delay(index * 100).duration(400)}
                className="flex-row items-center mb-8"
              >
                {/* Selection Circle */}
                <TouchableOpacity
                  onPress={() => toggleSelect(item.id)}
                  hitSlop={{ top: 50, bottom: 50, left: 50, right: 50 }}
                  className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-4 ${
                    item.selected ? "border-black bg-black" : "border-gray-300"
                  }`}
                >
                  {item.selected && (
                    <View className="w-2 h-2 rounded-full bg-white" />
                  )}
                </TouchableOpacity>

                {/* Product Image */}
                <View className="w-24 h-24 bg-gray-100 rounded-2xl overflow-hidden mr-4 items-center justify-center">
                  {(() => {
                    const currentScale = item.scale || 1.5;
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

                {/* Details */}
                <View className="flex-1 h-24 justify-between">
                  <View>
                    <View className="flex-row justify-between items-start">
                      <Text
                        className="font-lexend-bold text-sm text-black w-[70%]"
                        numberOfLines={1}
                      >
                        {item.title}
                      </Text>
                      <Text className="font-lexend-bold text-sm text-black">
                        {item.price}
                      </Text>
                    </View>
                    <Text className="font-lexend text-xs text-gray-400 mt-1">
                      {item.variant}
                    </Text>
                  </View>

                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center bg-white rounded-full px-1 py-1 border border-gray-50 shadow-sm">
                      <TouchableOpacity
                        onPress={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
                      >
                        <Feather name="minus" size={14} color="black" />
                      </TouchableOpacity>
                      <Text className="font-lexend-bold text-sm mx-4">
                        {item.quantity}
                      </Text>
                      <TouchableOpacity
                        onPress={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
                      >
                        <Feather name="plus" size={14} color="black" />
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity onPress={() => removeItem(item.id)}>
                      <Text className="font-lexend-bold text-[12px] text-gray-400 tracking-tighter underline uppercase">
                        {t('remove')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Animated.View>
            ))}
            
            {/* Add bottom padding to ScrollView so content isn't hidden behind the fixed bill */}
            <View className="h-4" />
          </ScrollView>

          {/* Footer */}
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
            <View className="flex-row items-center justify-between mb-6">
              <Text className="font-lexend-bold text-xl text-black uppercase tracking-widest">
                {t('total')}
              </Text>
              <Text className="font-lexend-bold text-xl text-black">
                ${total.toLocaleString()}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.push("/checkout")}
              disabled={selectedItems.length === 0}
              className={`${selectedItems.length === 0 ? "bg-gray-300" : "bg-black"} w-full py-4 rounded-full items-center justify-center shadow-lg shadow-gray-400 mb-2`}
            >
              <Text className="text-white font-lexend-bold text-lg">{t('next')}</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
