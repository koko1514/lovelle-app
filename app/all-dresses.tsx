import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  TextInput,
 Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInDown , SlideInLeft, SlideOutLeft, FadeIn, FadeOut } from "react-native-reanimated";

import { BlurView } from "expo-blur";
import { useLanguage } from "../context/LanguageContext";

const { width } = Dimensions.get("window");
const cardWidth = (width - 40 - 15) / 2;

import { products } from "../data/products";


export default function AllDressesScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { filter } = useLocalSearchParams();
  const [viewType, setViewType] = useState("Product");
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isLengthOpen, setIsLengthOpen] = useState(false);
  const [isProductTypeOpen, setIsProductTypeOpen] = useState(false);
  const [isMaterialOpen, setIsMaterialOpen] = useState(false);

  const [selectedShipping, setSelectedShipping] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedLengths, setSelectedLengths] = useState<string[]>([]);
  const [selectedProductTypes, setSelectedProductTypes] = useState<string[]>(
    [],
  );
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("Default");
  const [appliedFilters, setAppliedFilters] = useState({
    colors: [] as string[],
    productTypes: [] as string[],
    materials: [] as string[],
    minPrice: "",
    maxPrice: "",
  });

  const toggleSelection = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    item: string,
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  const toggleSingleSelection = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    item: string,
  ) => {
    setter((prev) => (prev.includes(item) ? [] : [item]));
  };

  const activeFilter = (filter as string) || "All";
  const hasCustomFilters =
    appliedFilters.colors.length > 0 ||
    appliedFilters.productTypes.length > 0 ||
    appliedFilters.materials.length > 0 ||
    appliedFilters.minPrice !== "" ||
    appliedFilters.maxPrice !== "";
  const title = hasCustomFilters
    ? t("filtered_results")
    : activeFilter === "All"
      ? t("all_dresses")
      : activeFilter;

  const filteredProducts = products.filter((item) => {
    if (
      !hasCustomFilters &&
      activeFilter !== "All" &&
      item.category !== activeFilter
    )
      return false;

    const itemPrice = parseInt(item.price.replace(/[^0-9]/g, ""));
    if (
      appliedFilters.minPrice &&
      itemPrice < parseInt(appliedFilters.minPrice)
    )
      return false;
    if (
      appliedFilters.maxPrice &&
      itemPrice > parseInt(appliedFilters.maxPrice)
    )
      return false;

    if (appliedFilters.productTypes.length > 0) {
      const match = appliedFilters.productTypes.some((type) =>
        item.title.toLowerCase().includes(type.toLowerCase()),
      );
      if (!match) return false;
    }

    if (appliedFilters.materials.length > 0) {
      const match = appliedFilters.materials.some((material) =>
        item.title.toLowerCase().includes(material.toLowerCase()),
      );
      if (!match) return false;
    }

    if (appliedFilters.colors.length > 0) {
      const hexToWord: Record<string, string[]> = {
        "#000000": ["black"],
        "#F3E5D8": ["beige", "nude", "peach"],
        "#4A80D4": ["blue"],
        "#F3F4F6": ["white", "silver", "pearl", "crystal"],
        "#F9A8D4": ["pink"],
        "#E11D48": ["red"],
        "#884455": ["wine", "rosette"],
      };
      const match = appliedFilters.colors.some((colorHex) => {
        const words = hexToWord[colorHex] || [];
        return words.some((w) => item.title.toLowerCase().includes(w));
      });
      if (!match) return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "Default") return 0;
    if (sortBy === "Sort by Price : Low to High") {
      return (
        parseInt(a.price.replace(/[^0-9]/g, "")) -
        parseInt(b.price.replace(/[^0-9]/g, ""))
      );
    }
    if (sortBy === "Sort by Price : High to Low") {
      return (
        parseInt(b.price.replace(/[^0-9]/g, "")) -
        parseInt(a.price.replace(/[^0-9]/g, ""))
      );
    }
    if (sortBy === "Sort by Date : Old to New") {
      return a.id - b.id;
    }
    if (sortBy === "Sort by Date : New to Old") {
      return b.id - a.id;
    }
    if (sortBy === "Best Selling") {
      return ((b as any).isHot ? 1 : 0) - ((a as any).isHot ? 1 : 0);
    }
    return 0;
  });

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-4 pt-5 pb-4">
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-sm shadow-black border border-gray-100"
          >
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>
        </Animated.View>

        {/* @ts-ignore */}
        <Animated.View
          // @ts-ignore
          sharedTransitionTag="searchBar"
          className="flex-1 mx-3 bg-gray-50 border border-gray-100 rounded-full shadow-sm shadow-black"
        >
          <TouchableOpacity
            onPress={() => router.push("/search")}
            className="flex-row items-center h-11 px-4"
          >
            <Feather name="search" size={18} color="#9CA3AF" />
            <Text className="ml-2 text-gray-400 font-lexend text-xs">
              {t('search_placeholder')}
            </Text>
          </TouchableOpacity>
        </Animated.View>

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

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Title */}
        <Text className="font-lexend-bold text-2xl text-center py-5 text-black">
          {title}
        </Text>

        {/* Controls Bar */}
        <View className="flex-row justify-between items-center px-5 py-4 border-b border-gray-50 z-50 relative">
          <View className="flex-row items-center gap-x-6 z-50">
            <TouchableOpacity
              onPress={() => setIsFilterVisible(true)}
              className="flex-row items-center"
            >
              <MaterialCommunityIcons
                name="filter-outline"
                size={20}
                color="black"
              />
              <Text className="font-lexend-bold text-[10px] ml-1 tracking-widest">
                {t('filters_label')}
              </Text>
            </TouchableOpacity>

            <View className="relative z-50">
              <TouchableOpacity
                onPress={() => setIsSortOpen(!isSortOpen)}
                className="flex-row items-center"
              >
                <MaterialCommunityIcons
                  name="sort-variant"
                  size={20}
                  color="black"
                />
                <Text className="font-lexend-bold text-[10px] ml-1 tracking-widest">
                  {t('sort_by')}
                </Text>
              </TouchableOpacity>

              {isSortOpen && (
                <>
                  <TouchableOpacity
                    activeOpacity={1}
                    style={{
                      position: "absolute",
                      top: -1000,
                      left: -1000,
                      width: 3000,
                      height: 3000,
                      zIndex: 90,
                    }}
                    onPress={() => setIsSortOpen(false)}
                  />
                  <View
                    className="absolute top-8 -left-4 bg-white rounded-2xl shadow-lg border border-gray-100 w-[240px] z-[100]"
                    style={{
                      zIndex: 100,
                      elevation: 10,
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.1,
                      shadowRadius: 10,
                    }}
                  >
                  {[
                    { key: "Best Selling", label: t("best_selling") },
                    { key: "Sort by Date : Old to New", label: t("sort_date_old_new") },
                    { key: "Sort by Date : New to Old", label: t("sort_date_new_old") },
                    { key: "Sort by Price : High to Low", label: t("sort_price_high_low") },
                    { key: "Sort by Price : Low to High", label: t("sort_price_low_high") },
                  ].map((option, index) => (
                    <TouchableOpacity
                      key={option.key}
                      onPress={() => {
                        setSortBy(sortBy === option.key ? "Default" : option.key);
                        setIsSortOpen(false);
                      }}
                      className={`px-5 py-4 ${index !== 4 ? "border-b border-gray-100" : ""}`}
                    >
                      <Text
                        className={`font-lexend text-xs ${sortBy === option.key ? "text-black font-lexend-bold" : "text-gray-500"}`}
                      >
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                </>
              )}
            </View>
          </View>

          <View className="flex-row items-center">
            <TouchableOpacity onPress={() => setViewType("Model")}>
              <Text
                className={`font-lexend-bold text-[10px] tracking-widest ${viewType === "Model" ? "text-black border-b border-black" : "text-gray-400"}`}
              >
                {t('model_view')}
              </Text>
            </TouchableOpacity>
            <Text className="mx-2 text-gray-300">|</Text>
            <TouchableOpacity onPress={() => setViewType("Product")}>
              <Text
                className={`font-lexend-bold text-[10px] tracking-widest ${viewType === "Product" ? "text-black border-b border-black" : "text-gray-400"}`}
              >
                {t('product_view')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Product Grid */}
        <View className="px-5 pt-6 flex-row flex-wrap justify-between z-0">
          {sortedProducts.map((item, index) => {
            const isModelView = viewType === "Model" && (item as any).modelImage;
            const currentScale = isModelView
              ? (item as any).modelScale || item.scale || 1.0
              : item.scale || 1.0;

            return (
            <Animated.View
              entering={FadeInDown.delay(index * 100).duration(500)}
              key={item.id}
              className="mb-8"
              style={{ width: cardWidth }}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push({ pathname: "/product-detail", params: { id: item.id } })}
              >
                <View className={`w-full h-52 bg-[#f8f9fa] rounded-2xl mb-3 relative overflow-hidden items-center justify-center ${isModelView ? "p-0" : "p-2"}`}>
                  <Image
                    source={
                      isModelView
                        ? (item as any).modelImage
                        : item.image
                    }
                    className="w-full h-full"
                    resizeMode="contain"
                    style={{
                      transformOrigin: isModelView ? "top" : "center",
                      transform: [{ scale: currentScale }],
                    }}
                  />
                  {/* Badges */}
                  {/* @ts-ignore */}
                  {item.isHot && (
                    <View className="absolute top-4 left-4 bg-gray-200 px-2 py-1 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-gray-700">
                        HOT
                      </Text>
                    </View>
                  )}
                  {/* @ts-ignore */}
                  {item.isDiscount && (
                    <View className="absolute top-4 left-4 bg-black px-2 py-1 rounded-md">
                      <Text className="text-[10px] font-lexend-bold text-white">
                        {/* @ts-ignore */}
                        {item.discount}
                      </Text>
                    </View>
                  )}
                  <TouchableOpacity className="absolute top-4 right-4 bg-white/80 w-8 h-8 rounded-full items-center justify-center">
                    <Ionicons name="heart-outline" size={18} color="black" />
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
            </Animated.View>
            );
          })}
        </View>

        <View className="h-10" />
      </ScrollView>

      {/* Filter Sidebar Modal */}
      <Modal
        visible={isFilterVisible}
        animationType="none"
        transparent={true}
        onRequestClose={() => setIsFilterVisible(false)}
      >
        <View className="flex-1">
          {/* Full Screen Backdrop with Blur */}
          <Animated.View
            entering={FadeIn.duration(500)}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}
          >
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setIsFilterVisible(false)}
              className="flex-1"
            >
              <BlurView
                intensity={80}
                tint="dark"
                className="flex-1"
                style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
              />
            </TouchableOpacity>
          </Animated.View>

          {/* Sidebar Content */}
          <Animated.View
            entering={SlideInLeft.duration(300)}
            exiting={SlideOutLeft.duration(300)}
            className="w-[85%] bg-white h-full"
            style={{ zIndex: 50 }}
          >
            <SafeAreaView className="flex-1">
              {/* Sidebar Header */}
              <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-100">
                <Text className="font-lexend-bold text-xl">{t('filters_label')}</Text>
                <TouchableOpacity onPress={() => setIsFilterVisible(false)}>
                  <Ionicons name="close" size={24} color="black" />
                </TouchableOpacity>
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                className="flex-1 px-6 pt-4"
              >
                {/* Shipping Section */}
                <View className="border-b border-gray-200 pb-6 mb-6">
                  <TouchableOpacity
                    onPress={() =>
                      toggleSelection(setSelectedShipping, "Express US")
                    }
                    className="flex-row items-center mb-4"
                  >
                    <View
                      className={`w-5 h-5 rounded-full border ${selectedShipping.includes("Express US") ? "border-black" : "border-gray-300"} items-center justify-center mr-3 bg-white`}
                    >
                      {selectedShipping.includes("Express US") && (
                        <View className="w-3 h-3 rounded-full bg-black" />
                      )}
                    </View>
                    <Text className="font-lexend text-sm">Express US</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      toggleSelection(setSelectedShipping, "Express Soldout")
                    }
                    className="flex-row items-center"
                  >
                    <View
                      className={`w-5 h-5 rounded-full border ${selectedShipping.includes("Express Soldout") ? "border-black" : "border-gray-300"} items-center justify-center mr-3 bg-white`}
                    >
                      {selectedShipping.includes("Express Soldout") && (
                        <View className="w-3 h-3 rounded-full bg-black" />
                      )}
                    </View>
                    <Text className="font-lexend text-sm text-black">
                      Express Soldout
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Price Section */}
                <View className="border-b border-gray-200 pb-6 mb-6">
                  <Text className="font-lexend-bold text-sm mb-4">{t('price_label')}</Text>
                  <View className="flex-row items-center">
                    <Text className="font-lexend text-sm">$</Text>
                    <TextInput
                      placeholder="1"
                      placeholderTextColor="black"
                      value={minPrice}
                      onChangeText={setMinPrice}
                      keyboardType="numeric"
                      className="flex-1 mx-2 font-lexend text-sm"
                    />
                    <Text className="font-lexend text-[10px] text-gray-400 font-lexend-bold mr-4">
                      USD
                    </Text>
                    <Text className="font-lexend text-sm">-</Text>
                    <TextInput
                      placeholder="1,600"
                      placeholderTextColor="black"
                      value={maxPrice}
                      onChangeText={setMaxPrice}
                      keyboardType="numeric"
                      className="flex-1 mx-2 font-lexend text-sm text-right"
                    />
                    <Text className="font-lexend text-[10px] text-gray-400 font-lexend-bold">
                      USD
                    </Text>
                  </View>
                </View>

                {/* Color Section */}
                <View className="border-b border-gray-200 pb-6 mb-6">
                  <Text className="font-lexend-bold text-sm mb-4">{t('color_label')}</Text>
                  <View className="flex-row flex-wrap gap-4">
                    {[
                      "#F3E5D8",
                      "#000000",
                      "#4A80D4",
                      "#9CA3AF",
                      "#F3F4F6",
                      "#F9A8D4",
                      "#E11D48",
                      "#A78BFA",
                      "#884455",
                    ].map((color, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() =>
                          toggleSelection(setSelectedColors, color)
                        }
                        className={`w-10 h-10 rounded-full items-center justify-center ${selectedColors.includes(color) ? "border border-black p-[2px]" : ""}`}
                      >
                        <View
                          style={{ backgroundColor: color }}
                          className="w-full h-full rounded-full"
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Length Section */}
                <View className="border-b border-gray-200 pb-6 mb-6">
                  <TouchableOpacity
                    onPress={() => setIsLengthOpen(!isLengthOpen)}
                    className="flex-row justify-between items-center mb-4"
                  >
                    <Text className="font-lexend-bold text-sm">{t('length_label')}</Text>
                    <Ionicons
                      name={isLengthOpen ? "chevron-up" : "chevron-down"}
                      size={18}
                      color="black"
                    />
                  </TouchableOpacity>
                  {isLengthOpen && (
                    <View className="gap-y-4">
                      {["Mini", "Midi", "Maxi"].map((item) => (
                        <TouchableOpacity
                          key={item}
                          onPress={() =>
                            toggleSingleSelection(setSelectedLengths, item)
                          }
                          className="flex-row items-center"
                        >
                          <View
                            className={`w-5 h-5 rounded-full border ${selectedLengths.includes(item) ? "border-black" : "border-gray-300"} mr-3 bg-white items-center justify-center`}
                          >
                            {selectedLengths.includes(item) && (
                              <View className="w-3 h-3 rounded-full bg-black" />
                            )}
                          </View>
                          <Text className="font-lexend text-sm">{item}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>

                {/* Product Type Section */}
                <View className="border-b border-gray-200 pb-6 mb-6">
                  <TouchableOpacity
                    onPress={() => setIsProductTypeOpen(!isProductTypeOpen)}
                    className="flex-row justify-between items-center mb-4"
                  >
                    <Text className="font-lexend-bold text-sm">
                      {t('product_type')}
                    </Text>
                    <Ionicons
                      name={isProductTypeOpen ? "chevron-up" : "chevron-down"}
                      size={18}
                      color="black"
                    />
                  </TouchableOpacity>
                  {isProductTypeOpen && (
                    <View className="gap-y-4">
                      {["Blouse", "Corset", "Dress", "Gown", "Skirt"].map(
                        (item) => (
                          <TouchableOpacity
                            key={item}
                            onPress={() =>
                              toggleSingleSelection(
                                setSelectedProductTypes,
                                item,
                              )
                            }
                            className="flex-row items-center"
                          >
                            <View
                              className={`w-5 h-5 rounded-full border ${selectedProductTypes.includes(item) ? "border-black" : "border-gray-300"} mr-3 bg-white items-center justify-center`}
                            >
                              {selectedProductTypes.includes(item) && (
                                <View className="w-3 h-3 rounded-full bg-black" />
                              )}
                            </View>
                            <Text className="font-lexend text-sm">{item}</Text>
                          </TouchableOpacity>
                        ),
                      )}
                    </View>
                  )}
                </View>

                {/* Material Section */}
                <View className="pb-6 mb-6">
                  <TouchableOpacity
                    onPress={() => setIsMaterialOpen(!isMaterialOpen)}
                    className="flex-row justify-between items-center mb-4"
                  >
                    <Text className="font-lexend-bold text-sm">{t('material')}</Text>
                    <Ionicons
                      name={isMaterialOpen ? "chevron-up" : "chevron-down"}
                      size={18}
                      color="black"
                    />
                  </TouchableOpacity>
                  {isMaterialOpen && (
                    <View className="gap-y-4">
                      {[
                        "Lace",
                        "Combined Fabric",
                        "Velvet",
                        "Tulle",
                        "Organza",
                        "Satin",
                        "Sequins",
                      ].map((item) => (
                        <TouchableOpacity
                          key={item}
                          onPress={() =>
                            toggleSingleSelection(setSelectedMaterials, item)
                          }
                          className="flex-row items-center"
                        >
                          <View
                            className={`w-5 h-5 rounded-full border ${selectedMaterials.includes(item) ? "border-black" : "border-gray-300"} mr-3 bg-white items-center justify-center`}
                          >
                            {selectedMaterials.includes(item) && (
                              <View className="w-3 h-3 rounded-full bg-black" />
                            )}
                          </View>
                          <Text className="font-lexend text-sm">{item}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              </ScrollView>

              {/* Footer Buttons */}
              <View className="flex-row gap-x-4 px-6 py-6 border-t border-gray-100">
                <TouchableOpacity
                  onPress={() => {
                    setSelectedShipping([]);
                    setSelectedColors([]);
                    setSelectedLengths([]);
                    setSelectedProductTypes([]);
                    setSelectedMaterials([]);
                    setMinPrice("");
                    setMaxPrice("");
                    setAppliedFilters({
                      colors: [],
                      productTypes: [],
                      materials: [],
                      minPrice: "",
                      maxPrice: "",
                    });
                  }}
                  className="flex-1 py-4 border border-gray-200 rounded-full items-center"
                >
                  <Text className="font-lexend-bold text-sm">{t('clear_all')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setAppliedFilters({
                      colors: selectedColors,
                      productTypes: selectedProductTypes,
                      materials: selectedMaterials,
                      minPrice,
                      maxPrice,
                    });
                    setIsFilterVisible(false);
                  }}
                  className="flex-1 py-4 bg-black rounded-full items-center"
                >
                  <Text className="font-lexend-bold text-sm text-white">
                    {t('apply_filters')}
                  </Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
