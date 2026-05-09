import { Feather, Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import React, { useState, useEffect, useRef } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, { FadeOutRight } from "react-native-reanimated";
import { useLanguage } from "../context/LanguageContext";
import { useWishlist } from "../context/WishlistContext";

const { width } = Dimensions.get("window");
// Container has px-5 (20 units padding left/right), so width - 40
// We give a little gap between cards, e.g., 15 units.
const cardWidth = (width - 40 - 15) / 2;

// const filters = ["All", "New", "Popular", "Sale"];

import { products } from "../data/products";

export default function HomeScreen() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const { toggleFavorite, isFavorite } = useWishlist();
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeBanner, setActiveBanner] = useState(0);

  // Optimasi: Memoize list produk agar tidak dihitung ulang setiap render
  const filteredProducts = React.useMemo(() => {
    return products
      .filter((item) => activeFilter === "All" || item.category === activeFilter)
      .sort((a, b) => {
        if (activeFilter === "All") {
          return (a.sortOrder || 0) - (b.sortOrder || 0);
        }
        return 0;
      });
  }, [activeFilter, products]);

  const flatListRef = useRef<FlatList>(null);

  const filters = [
    { key: "All", label: t("filter_all") },
    { key: "New", label: t("filter_new") },
    { key: "Popular", label: t("filter_popular") },
    { key: "Sale", label: t("filter_sale") },
  ];

  const banners = [
    {
      id: "1",
      image: require("../assets/images/carousell_1.png"),
      brandLogo: require("../assets/images/Rouge.png"),
      title: "NEW SPRING COLLECTION",
      targetFilter: "New",
      layout: { alignItems: "flex-start", textAlign: "left" },
    },
    {
      id: "2",
      image: require("../assets/images/carousell_2.png"),
      brandLogo: require("../assets/images/Clock_Strikes.png"),
      title: "COLLECTION",
      targetFilter: "Popular",
      logoHeight: 80,
      layout: {
        alignItems: "center",
        textAlign: "center",
        marginTop: 16,
        gap: 0,
      },
      logoStyle: { transform: [{ translateY: 25 }] },
      titleStyle: { zIndex: 10, transform: [{ translateY: 10 }] },
    },
    {
      id: "3",
      image: require("../assets/images/carousell_3.png"),
      brandLogo: require("../assets/images/Soiree.png"),
      title: "COLLECTION",
      targetFilter: "Sale",
      layout: {
        alignItems: "flex-end",
        textAlign: "right",
        paddingRight: 10,
        gap: 0,
      },
      logoStyle: { transform: [{ translateY: 20 }] },
      titleStyle: { transform: [{ translateY: 0 }] },
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeBanner + 1) % banners.length;
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [activeBanner, banners.length]);

  const handleScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const offset = event.nativeEvent.contentOffset.x;
    const activeIndex = Math.round(offset / slideSize);
    setActiveBanner(activeIndex);
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <StatusBar style="dark" />

      {/* Header: Search & Cart */}
      <View className="flex-row items-center px-4 pt-5 pb-4">
        {/* @ts-ignore */}
        <Animated.View
          // @ts-ignore
          sharedTransitionTag="searchBar"
          className="flex-1 mr-4 bg-gray-50 border border-gray-100 rounded-full shadow-sm shadow-black"
        >
          <TouchableOpacity
            onPress={() => router.push("/search")}
            activeOpacity={0.9}
            className="flex-row items-center h-12 px-4"
          >
            <Feather name="search" size={20} color="black" />
            <Text className="flex-1 ml-3 font-lexend text-xs text-gray-400">
              {t('search_placeholder')}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Cart Button */}
        {/* @ts-ignore */}
        <Animated.View sharedTransitionTag="cartButton">
          <TouchableOpacity
            onPress={() => router.push("/cart")}
            className="w-12 h-12 bg-black rounded-full items-center justify-center shadow-lg shadow-gray-300"
            activeOpacity={0.8}
          >
            <Ionicons name="cart-outline" size={24} color="white" />
          </TouchableOpacity>
        </Animated.View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Greeting */}
        <Text className="px-5 text-xl font-lexend-bold text-black mb-4">
          {t('hello_lovely')}
        </Text>

        {/* Banner Carousel */}
        <View className="mb-5">
          <View className="h-[220px]">
            <FlatList
              ref={flatListRef}
              data={banners}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={handleScroll}
              keyExtractor={(item) => item.id}
              renderItem={({ item }: { item: any }) => (
                <View style={{ width: width }} className="h-full px-5">
                  <View className="flex-1 shadow-sm shadow-black rounded-[30px]">
                    <View className="flex-1 rounded-[30px] overflow-hidden relative">
                      <Image
                        source={item.image}
                        style={{
                          width: "100%",
                          height: "100%",
                          position: "absolute",
                          transform: [{ scale: item.id === "3" ? 1.2 : 1 }],
                        }}
                        resizeMode="cover"
                      />
                      <View className="absolute top-0 left-0 right-0 bottom-0 bg-white/10" />

                      <View className="flex-1 p-6 justify-between">
                        <View
                          className="mt-4"
                          style={{
                            alignItems: item.layout?.alignItems || "flex-start",
                            marginTop: item.layout?.marginTop || 16, // Default mt-4
                            marginLeft: item.layout?.marginLeft || 0,
                            marginRight: item.layout?.marginRight || 0,
                            marginBottom: item.layout?.marginBottom || 0,
                            padding: item.layout?.padding || 0,
                            paddingLeft: item.layout?.paddingLeft || 0,
                            paddingRight: item.layout?.paddingRight || 0,
                            paddingTop: item.layout?.paddingTop || 0,
                            paddingBottom: item.layout?.paddingBottom || 0,
                          }}
                        >
                          {item.brandLogo && (
                            <Image
                              source={item.brandLogo}
                              style={{
                                width: item.logoWidth || 180,
                                height: item.logoHeight || 80,
                                ...item.logoStyle,
                              }}
                              resizeMode="contain"
                            />
                          )}
                          <Text
                            className="text-white text-[10px] font-lexend tracking-widest mt-1"
                            style={{
                              textShadowColor: "rgba(0,0,0,0.6)",
                              textShadowOffset: { width: 1, height: 1 },
                              textShadowRadius: 3,
                              textAlign: item.layout?.textAlign || "left",
                              ...item.titleStyle,
                            }}
                          >
                            {item.title}
                          </Text>
                        </View>

                        <TouchableOpacity
                          className="bg-white px-5 py-3 rounded-full self-start shadow-sm"
                          activeOpacity={0.9}
                          onPress={() => router.push({ pathname: "/all-dresses", params: { filter: item.targetFilter } })}
                        >
                          <Text className="text-black font-lexend-bold text-xs">
                            {t('shop_now')}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              )}
            />
          </View>

          {/* Pagination */}
          <View className="flex-row items-center justify-center mt-5 gap-x-2">
            {banners.map((_, index) => (
              <View
                key={index}
                className={`h-2 rounded-full ${
                  activeBanner === index ? "w-2 bg-black" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </View>
        </View>

        {/* Section Heading */}
        <View className="px-5 mb-4">
          <Text className="text-lg font-lexend-bold text-black mb-4">
            {t('discover_dresses')}
          </Text>

          {/* Filters */}
          <View
            className="flex-row justify-center items-center py-2"
          >
            {filters.map((filter, index) => {
              const isActive = activeFilter === filter.key;
              return (
                <TouchableOpacity
                  key={filter.key}
                  onPress={() => setActiveFilter(filter.key)}
                  className={`${
                    language === "Bahasa Indonesia" ? "px-3.5" : "px-5"
                  } py-2.5 rounded-full ${
                    index !== filters.length - 1 ? "mr-2.5" : ""
                  } border ${
                    isActive
                      ? "bg-black border-black shadow-sm shadow-black"
                      : "bg-white border-gray-100 shadow-sm shadow-black"
                  }`}
                >
                  <Text
                    className={`font-lexend text-xs ${
                      isActive ? "text-white font-lexend-bold" : "text-black"
                    }`}
                  >
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* See More */}
          <View className="items-end mt-4 mb-2">
            <TouchableOpacity
              onPress={() => router.push({ pathname: "/all-dresses", params: { filter: activeFilter } })}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text className="text-black font-lexend-bold text-xs underline">
                {t('see_more')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Product Grid */}
        <View className="px-5 flex-row flex-wrap justify-between">
          {filteredProducts.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="mb-8"
                style={{ width: cardWidth }}
                activeOpacity={0.8}
                onPress={() => router.push({ pathname: "/product-detail", params: { id: item.id } })}
              >
                <View className="w-full h-52 bg-[#f8f9fa] rounded-2xl p-2 mb-3 relative overflow-hidden items-center justify-center">
                  <Image
                    source={item.image}
                    className="w-full h-full"
                    resizeMode="contain"
                    style={{ transform: [{ scale: item.scale || 1.0 }] }}
                  />
                  {/* Badges */}
                  {item.isHot && (
                    <View className="absolute top-4 left-4 bg-gray-200 px-2 py-1 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-gray-700">
                        HOT
                      </Text>
                    </View>
                  )}
                  {item.isDiscount && (
                    <View className="absolute top-4 left-4 bg-black px-2 py-1 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-white">
                        {item.discount}
                      </Text>
                    </View>
                  )}
                  {/* Heart Icon */}
                  <TouchableOpacity
                    onPress={() => toggleFavorite(item.id)}
                    activeOpacity={0.7}
                    className="absolute top-4 right-4 bg-white/80 w-8 h-8 rounded-full items-center justify-center"
                  >
                    <Ionicons
                      name={isFavorite(item.id) ? "heart" : "heart-outline"}
                      size={18}
                      color="black"
                    />
                  </TouchableOpacity>
                </View>
                <Text
                  className="text-black font-lexend text-xs mb-1 px-1"
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
                <View className="flex-row items-center gap-x-2 px-1">
                  <Text className="text-black font-lexend-bold text-sm">
                    {item.price}
                  </Text>
                  {/* @ts-ignore */}
                  {item.oldPrice && (
                    <Text className="text-gray-400 font-lexend text-xs line-through">
                      {/* @ts-ignore */}
                      {item.oldPrice}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
        </View>

        {/* Spacer for BottomNav */}
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
