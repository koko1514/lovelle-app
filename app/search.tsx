import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  FadeInLeft,
  FadeOut,
  Layout,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLanguage } from "../context/LanguageContext";
import { useWishlist } from "../context/WishlistContext";
import { Product, products } from "../data/products";
import { getSuggestions, popularSearches, searchProducts } from "../data/search";

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2; // 24px padding each side, 16px gap

// Shown before anything is typed
const suggestedProducts = [16, 8, 13, 2]
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is Product => !!product);

const HighlightText = ({ text, query }: { text: string; query: string }) => {
  if (!query)
    return <Text className="font-lexend text-xs text-black">{text}</Text>;
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);

  if (index === -1)
    return <Text className="font-lexend text-xs text-black">{text}</Text>;

  const before = text.substring(0, index);
  const match = text.substring(index, index + query.length);
  const after = text.substring(index + query.length);

  return (
    <Text className="font-lexend text-xs text-black">
      {before}
      <Text className="font-lexend-bold">{match}</Text>
      {after}
    </Text>
  );
};

export default function SearchScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [searchText, setSearchText] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const { toggleFavorite, isFavorite } = useWishlist();

  const hasQuery = searchText.trim().length > 0;
  const results = searchProducts(searchText);
  const noResults = hasQuery && results.length === 0;
  const displayedData = results.length > 0 ? results : suggestedProducts;

  const filteredSuggestions = getSuggestions(searchText);

  const isSearching = showDropdown && filteredSuggestions.length > 0;

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    setShowDropdown(text.length > 0);
  };

  const handleSelectSuggestion = (item: string) => {
    setSearchText(item);
    setShowDropdown(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Container */}
      <View className="z-50 px-4 pt-5 pb-2">
        <View className="flex-row items-start">
          {/* Back Button Container - Use a View with height matching input row for centering */}
          <View className="h-12 justify-center">
            <Animated.View entering={FadeInLeft.delay(100).duration(400)}>
              <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-sm shadow-black border border-gray-100"
              >
                <Ionicons name="chevron-back" size={24} color="black" />
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Container for Expanding Search Bar - Fixed height prevents pushing content */}
          <View className="flex-1 ml-3 h-12 z-50">
            <Animated.View
              // @ts-ignore
              sharedTransitionTag="searchBar"
              layout={Layout.duration(300).easing(
                Easing.bezier(0.4, 0, 0.2, 1),
              )}
              className={`absolute top-0 left-0 right-0 overflow-hidden rounded-[32px] ${
                isSearching
                  ? "bg-white shadow-2xl shadow-black border border-gray-100"
                  : "bg-gray-100 border border-gray-50 shadow-md shadow-gray-200"
              }`}
            >
            {/* Input Row */}
            <View className="flex-row items-center h-12 px-4">
              <Feather name="search" size={20} color="black" />
              <TextInput
                autoFocus
                value={searchText}
                onChangeText={handleSearchChange}
                placeholder={t('search_placeholder')}
                placeholderTextColor="#9CA3AF"
                className="flex-1 ml-2 font-lexend text-xs text-black"
                onFocus={() => searchText.length > 0 && setShowDropdown(true)}
                onSubmitEditing={() => setShowDropdown(false)}
                returnKeyType="search"
              />
            </View>

            {/* Suggestions Content - Revealed when isSearching is true */}
            {isSearching && (
              <Animated.View
                entering={FadeInDown.duration(400)}
                exiting={FadeOut.duration(150)}
                className="pb-3"
              >
                <View className="h-[1px] bg-gray-100 mx-5" />
                {filteredSuggestions.map((item, index) => (
                  <View key={index}>
                    <TouchableOpacity
                      onPress={() => handleSelectSuggestion(item)}
                      className="px-6 py-4"
                    >
                      <HighlightText text={item} query={searchText} />
                    </TouchableOpacity>
                    {index < filteredSuggestions.length - 1 && (
                      <View className="h-[1px] bg-gray-100 mx-6" />
                    )}
                  </View>
                ))}
              </Animated.View>
            )}
          </Animated.View>
        </View>
      </View>
    </View>

    {/* 2. UBAH ScrollView menjadi Animated.ScrollView dan beri efek FadeInDown */}
      <Animated.ScrollView
        entering={FadeInDown.delay(150).duration(400)}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        onScrollBeginDrag={() => setShowDropdown(false)}
        className="flex-1"
      >
        {/* Search Content */}
        {noResults && (
          <Text className="font-lexend text-sm text-gray-400 px-5 mt-4">
            {t("no_search_results")}
          </Text>
        )}
        {(!hasQuery || noResults) && (
          <View className="px-2 mt-4">
            <Text className="font-lexend-bold text-xl mb-4">
              {t('popular_searches')}
            </Text>
            <View className="flex-row flex-wrap gap-3 mb-4">
              {popularSearches.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelectSuggestion(item)}
                  className="px-3 py-2.5 rounded-full bg-white shadow-sm shadow-black border border-gray-100"
                >
                  <Text className="font-lexend text-xs text-black">{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Dynamic Grid (Suggestions or Results) */}
        <View className="px-5 mt-3">
          <Text className="font-lexend-bold text-xl mb-4">
            {results.length > 0 ? t("search_results") : t("search_suggestions")}
          </Text>
          <View className="flex-row flex-wrap justify-between">
            {displayedData.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.8}
                onPress={() =>
                  router.push({
                    pathname: "/product-detail",
                    params: { id: item.id },
                  })
                }
                style={{ width: cardWidth }}
                className="mb-6"
              >
                <View className="relative h-48 rounded-2xl bg-gray-100 overflow-hidden">
                  <Image
                    source={item.modelImage || item.image}
                    className="w-full h-80"
                    style={{ position: "absolute", top: 0 }}
                    resizeMode="cover"
                  />
                  {item.isHot && (
                    <View className="absolute top-2 left-2 bg-gray-200 px-2 py-0.5 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-gray-700">
                        HOT
                      </Text>
                    </View>
                  )}
                  {item.isDiscount && (
                    <View className="absolute top-2 left-2 bg-black px-2 py-0.5 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-white">
                        {item.discount}
                      </Text>
                    </View>
                  )}
                  <TouchableOpacity
                    onPress={() => toggleFavorite(item.id)}
                    className="absolute top-2 right-2 w-8 h-8 items-center justify-center rounded-full bg-white/80"
                  >
                    <Ionicons
                      name={isFavorite(item.id) ? "heart" : "heart-outline"}
                      size={18}
                      color="black"
                    />
                  </TouchableOpacity>
                </View>
                <Text className="font-lexend text-sm mt-3 text-black">
                  {item.title}
                </Text>
                <Text className="font-lexend-bold text-sm mt-1 text-black">
                  {item.price}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
