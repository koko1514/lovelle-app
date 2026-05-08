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

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2; // 24px padding each side, 16px gap

const popularSearches = [
  "mini dress",
  "corset",
  "new collection",
  "party outfit",
  "pink dress",
  "night look",
];

const searchSuggestions = [
  {
    id: 1,
    title: "Parisienne Lace Set",
    price: "$630",
    image: require("../assets/images/parisienne-laces-set.png"),
    isHot: true,
  },
  {
    id: 2,
    title: "Elegant Red Lace",
    price: "$500",
    image: require("../assets/images/elegant-red-lace.png"),
    isHot: false,
  },
  {
    id: 3,
    title: "Beige Feather Lace",
    price: "$650",
    image: require("../assets/images/beiged-feather-lace.png"),
    isHot: true,
  },
  {
    id: 4,
    title: "Soft Peach Roselle",
    price: "$550",
    image: require("../assets/images/soft-peach-roselle.png"),
    isHot: false,
  },
];

const miniDressResults = [
  {
    id: 1,
    title: "Pink Blush Rosy",
    price: "$520",
    image: require("../assets/images/pink-blush-rosy.png"), // Matching pink style
    isHot: false,
  },
  {
    id: 2,
    title: "Soft Peach Roselle",
    price: "$550",
    image: require("../assets/images/soft-peach-roselle.png"),
    isHot: false,
  },
  {
    id: 3,
    title: "Black Flower Velvet",
    price: "$700",
    image: require("../assets/images/black-flower-velvet.png"),
    isHot: false,
  },
  {
    id: 4,
    title: "Classic Night Muse",
    price: "$400",
    image: require("../assets/images/classic-night-muse.png"), // Matching dark style
    isHot: true,
  },
  {
    id: 5,
    title: "Nude Velvet Lace",
    price: "$650",
    image: require("../assets/images/nude-velvet-lace.png"),
    isHot: false,
  },
  {
    id: 6,
    title: "Garden of Eden",
    price: "$420",
    image: require("../assets/images/garden-of-eden.png"), // Matching floral/pink style
    isDiscount: true,
    discount: "-40%",
  },
];

const dropdownSuggestions = [
  "Mini",
  "Mini Dress",
  "Blossom",
  "Amorrete",
  "Midnight",
  "Muse",
];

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

  const isMiniDress = searchText.toLowerCase() === "mini dress";
  const displayedData = isMiniDress ? miniDressResults : searchSuggestions;

  const filteredSuggestions = dropdownSuggestions.filter((item) =>
    item.toLowerCase().includes(searchText.toLowerCase()),
  );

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
        className="flex-1"
      >
        {/* Search Content */}
        {!isMiniDress && (
          <View className="px-2 mt-4">
            <Text className="font-lexend-bold text-xl mb-4">
              {t('popular_searches')}
            </Text>
            <View className="flex-row flex-wrap gap-3 mb-4">
              {popularSearches.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSearchText(item)}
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
            {isMiniDress ? t("search_results") : t("search_suggestions")}
          </Text>
          <View className="flex-row flex-wrap justify-between">
            {displayedData.map((item) => (
              <View key={item.id} style={{ width: cardWidth }} className="mb-6">
                <View className="relative h-48 rounded-2xl bg-gray-100 overflow-hidden">
                  <Image
                    source={item.image}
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
                  {/* @ts-ignore */}
                  {item.isDiscount && (
                    <View className="absolute top-2 left-2 bg-black px-2 py-0.5 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-white">
                        {/* @ts-ignore */}
                        {item.discount}
                      </Text>
                    </View>
                  )}
                  <TouchableOpacity className="absolute top-2 right-2 w-8 h-8 items-center justify-center rounded-full bg-white/80">
                    <Ionicons name="heart-outline" size={18} color="black" />
                  </TouchableOpacity>
                </View>
                <Text className="font-lexend text-sm mt-3 text-black">
                  {item.title}
                </Text>
                <Text className="font-lexend-bold text-sm mt-1 text-black">
                  {item.price}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
