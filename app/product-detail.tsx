import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  FlatList,
  StyleSheet,
  Modal,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import Animated, {
  FadeInDown,
  FadeInRight,
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolate,
  FadeIn,
} from "react-native-reanimated";
import { products, Product } from "../data/products";

const SliderItem = ({ 
  item, 
  index, 
  scrollX, 
  SLIDE_WIDTH, 
  ITEM_SPACING, 
  product 
}: { 
  item: any, 
  index: number, 
  scrollX: any, 
  SLIDE_WIDTH: number, 
  ITEM_SPACING: number,
  product: Product
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * (SLIDE_WIDTH + ITEM_SPACING),
      index * (SLIDE_WIDTH + ITEM_SPACING),
      (index + 1) * (SLIDE_WIDTH + ITEM_SPACING),
    ];

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.85, 1, 0.85],
      Extrapolate.CLAMP
    );

    const rotateY = interpolate(
      scrollX.value,
      inputRange,
      [30, 0, -30],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.6, 1, 0.6],
      Extrapolate.CLAMP
    );

    return {
      opacity,
      transform: [
        { perspective: 1000 },
        { scale },
        { rotateY: `${rotateY}deg` },
      ],
    };
  });

  return (
    <Animated.View 
      style={[{ width: SLIDE_WIDTH, marginRight: ITEM_SPACING }, animatedStyle]} 
      className="h-full bg-[#f8f9fa] shadow-sm shadow-black/5 overflow-hidden"
    >
      <Image
        source={item}
        className="w-full h-full"
        resizeMode="contain"
        style={{
          transformOrigin: "top",
          transform: [
            { 
              scale: item === product.modelImage 
                ? (product.modelScale || 1.5) * 1.2 
                : (product.scale || 1.5) * 1.1 
            },
            {
              translateY: item !== product.modelImage ? 30 : 0
            }
          ],
        }}
      />
    </Animated.View>
  );
};

const { width } = Dimensions.get("window");

const PaginationDot = ({ index, scrollX, SLIDE_WIDTH, ITEM_SPACING }: { 
  index: number, 
  scrollX: any, 
  SLIDE_WIDTH: number, 
  ITEM_SPACING: number 
}) => {
  const dotStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * (SLIDE_WIDTH + ITEM_SPACING),
      index * (SLIDE_WIDTH + ITEM_SPACING),
      (index + 1) * (SLIDE_WIDTH + ITEM_SPACING),
    ];

    const width = interpolate(
      scrollX.value,
      inputRange,
      [8, 8, 8],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.15, 1, 0.15],
      Extrapolate.CLAMP
    );

    return {
      width,
      opacity,
    };
  });

  return (
    <Animated.View
      style={dotStyle}
      className="h-2 rounded-full bg-black mx-0.5"
    />
  );
};

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { t } = useLanguage();
  const product = products.find((p: Product) => p.id === Number(id));

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const { toggleFavorite, isFavorite: checkFavorite } = useWishlist();
  const isFavorite = product ? checkFavorite(product.id) : false;
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isDetailsModalVisible, setIsDetailsModalVisible] = useState(false);
  const [isReviewsExpanded, setIsReviewsExpanded] = useState(false);
  const [isSizeChartVisible, setIsSizeChartVisible] = useState(false);
  const [sizeUnit, setSizeUnit] = useState("CM");
  const [recommendedSize, setRecommendedSize] = useState<string | null>(null);
  const [measurements, setMeasurements] = useState({
    bust: "",
    underbust: "",
    waist: "",
    hips: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showSizeError, setShowSizeError] = useState(false);
  const { cartItems, addItem } = useCart();
  const hasItemsInCart = cartItems.length > 0;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const cartScale = useSharedValue(1);
  const scrollX = useSharedValue(0);
  
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x;
  });

  const animatedCartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cartScale.value }],
  }));

  const handlePressIn = () => {
    cartScale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    cartScale.value = withSpring(1);
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (product.sizes?.length && !selectedSize) {
      setShowSizeError(true);
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setShowSuccessModal(true);
      addItem({
        productId: product.id,
        title: product.title,
        price: product.price,
        variant: [selectedSize, product.colors?.[selectedColor]?.name]
          .filter(Boolean)
          .join(" / "),
        image: product.modelImage || product.image,
        scale: (product.modelImage ? product.modelScale : product.scale) || 1,
        quantity: qty,
      });
    }, 1500);
  };


  if (!product) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="font-lexend text-lg text-gray-500">Product not found</Text>
        <TouchableOpacity 
          onPress={() => router.back()}
          className="mt-4 px-6 py-2 bg-black rounded-full"
        >
          <Text className="text-white font-lexend">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Priority for images: product.images > [product.image, product.modelImage]
  const carouselImages = product.images || [
    product.image,
    product.modelImage || product.image,
    product.image,
  ];

  const SLIDE_WIDTH = width;
  const ITEM_SPACING = 0;

  return (
    <>
    <SafeAreaView className="flex-1 bg-white">
      {/* Custom Header */}
      <View className="flex-row justify-between items-center px-5 py-2 absolute top-12 left-0 right-0 z-10">
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-sm shadow-black border border-gray-100"
          >
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <TouchableOpacity
            onPress={() => router.push("/cart")}
            className="w-12 h-12 bg-black rounded-full items-center justify-center shadow-lg shadow-gray-300 relative"
            activeOpacity={0.8}
          >
            <Ionicons name="cart-outline" size={24} color="white" />
            {hasItemsInCart && (
              <View 
                className="absolute top-2.5 right-2.5 w-3 h-3 bg-[#FF4B4B] rounded-full border-2 border-black" 
              />
            )}
          </TouchableOpacity>
        </Animated.View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 75 }}
      >
        {/* Image Slider 3D */}
        <View className="h-[400px] relative mt-4">
          <Animated.FlatList
            data={carouselImages}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={SLIDE_WIDTH + ITEM_SPACING}
            decelerationRate="fast"
            scrollEventThrottle={16}
            onScroll={onScroll}
            contentContainerStyle={{
              paddingLeft: (width - SLIDE_WIDTH) / 2,
              paddingRight: (width - SLIDE_WIDTH) / 2 - ITEM_SPACING,
            }}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / (SLIDE_WIDTH + ITEM_SPACING)
              );
              setActiveImageIndex(index);
            }}
            renderItem={({ item, index }) => (
              <SliderItem
                item={item}
                index={index}
                scrollX={scrollX}
                SLIDE_WIDTH={SLIDE_WIDTH}
                ITEM_SPACING={ITEM_SPACING}
                product={product}
              />
            )}
            keyExtractor={(_, index) => index.toString()}
          />
        </View>

        {/* Pagination Dots */}
        <View className="flex-row justify-center items-center py-4 w-full">
          {carouselImages.map((_, index) => (
            <PaginationDot
              key={index}
              index={index}
              scrollX={scrollX}
              SLIDE_WIDTH={SLIDE_WIDTH}
              ITEM_SPACING={ITEM_SPACING}
            />
          ))}
        </View>

        {/* Content */}
        <View className="px-5 pb-24">
          {/* Tags */}
          <Animated.View entering={FadeInRight.delay(100).duration(800)}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              className="flex-row"
              contentContainerStyle={{
                paddingVertical: 1, paddingHorizontal: 2 ,
                marginBottom: 15,
              }}
            >
              {product.tags?.map((tag, index) => (
                <View
                  key={index}
                  className="px-4 py-1.5 bg-white border border-gray-100 rounded-full mr-2.5 shadow-md shadow-black"
                >
                  <Text className="text-gray-500 font-lexend text-[10px]">{tag}</Text>
                </View>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Title and Favorite */}
          <Animated.View 
            entering={FadeInDown.delay(200).duration(800)}
            className="flex-row justify-between items-start mb-2"
          >
            <View className="flex-1 mr-4">
              <Text className="font-lexend-bold text-xl text-black leading-8">
                {product.title}
              </Text>
            </View>
            <TouchableOpacity onPress={() => product && toggleFavorite(product.id)}>
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={26}
                color={"black"}
              />
            </TouchableOpacity>
          </Animated.View>


          {/* Description */}
          <Animated.View 
            entering={FadeInDown.delay(400).duration(800)}
            className="mb-8"
          >
            <Text
              className="text-gray-500 font-lexend text-xs leading-6"
              numberOfLines={3}
            >
              {product.description}
            </Text>

            <TouchableOpacity 
              onPress={() => setIsDetailsModalVisible(true)}
              className="mt-3"
            >
              <Text className="text-gray-500 font-lexend-bold text-xs underline">
                Read more
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Select Color */}
          <View className="mb-8">
            <Text className="font-lexend-bold text-sm mb-4">Select Color</Text>
            <View className="flex-row">
              {product.colors?.map((color: { name: string; hex: string }, index: number) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedColor(index)}
                  className={`w-10 h-10 rounded-full items-center justify-center mr-3 ${
                    selectedColor === index ? "border-2 border-black p-0.5" : ""
                  }`}
                >
                  <View
                    style={{ backgroundColor: color.hex }}
                    className="w-full h-full rounded-full border border-gray-100"
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Select Size */}
          <View className="mb-4">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="font-lexend-bold text-sm">Select Size</Text>
              <TouchableOpacity 
                onPress={() => setIsSizeChartVisible(true)}
                className="flex-row items-center"
              >
                <Image 
                  source={require("../assets/images/ruler.png")} 
                  className="w-7 h-7 mr-1" 
                  resizeMode="contain"
                />
                <Text className="font-lexend text-xs text-gray-400 ml-1">
                  {recommendedSize ? `We recommend size : ${recommendedSize}` : "Size Chart"}
                </Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row">
              {product.sizes?.map((size, index) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(selectedSize === size ? null : size)}
                  className={`flex-1 py-3 rounded-lg items-center justify-center ${
                    selectedSize === size ? "bg-black" : "bg-[#f8f9fa]"
                  } ${index !== (product.sizes?.length || 0) - 1 ? "mr-2" : ""}`}
                >
                  <Text
                    className={`font-lexend-bold text-xs ${
                      selectedSize === size ? "text-white" : "text-black"
                    }`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedSize && (() => {
              const stock = selectedSize === "XS" ? 3 : 
                            selectedSize === "S" ? 5 : 
                            selectedSize === "M" ? 0 : 
                            selectedSize === "L" ? 2 : 
                            selectedSize === "XL" ? 7 : 4;
              
              return (
                <Animated.Text
                  entering={FadeIn.duration(300)}
                  key={selectedSize}
                  className="mt-3 font-lexend text-[11px]"
                >
                  {stock <= 2 ? (
                    <Text className="text-gray-500">
                      Current Stock :{" "}
                      <Text className="font-lexend-bold text-orange-600">
                        {stock} left
                      </Text>
                    </Text>
                  ) : (
                    <Text className="text-gray-500">
                      Current Stock :{" "}
                      <Text className="font-lexend-bold text-black">
                        {stock} left
                      </Text>
                    </Text>
                  )}
                </Animated.Text>
              );
            })()}
          </View>

          {/* Simplified Reviews Section */}
          <Animated.View 
            entering={FadeInDown.delay(500).duration(800)}
            className="mt-3 pt-3 border-t border-gray-100"
          >
            <TouchableOpacity 
              activeOpacity={0.7}
              onPress={() => setIsReviewsExpanded(!isReviewsExpanded)}
              className="flex-row justify-between items-center"
            >
              <Text className="font-lexend text-sm text-black">
                Reviews ({product.reviews?.count || 0})
              </Text>
              <View className="flex-row items-center">
                <View className="flex-row mr-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Ionicons
                      key={s}
                      name="star"
                      size={16}
                      color={s <= (product.reviews?.rating || 5) ? "#000000" : "#E0E0E0"}
                    />
                  ))}
                </View>
                <Ionicons name={isReviewsExpanded ? "chevron-up" : "chevron-down"} size={16} color="black" />
              </View>
            </TouchableOpacity>

            {isReviewsExpanded && (() => {
              const review = product.featuredReview || {
                title: "A must have 💖",
                rating: 5,
                user: "HannahB",
                date: "Feb 20, 2026",
                content: "The fit really shapes the waist and supports nicely. The velvet feels rich, and the floral hem is so pretty. Got lots of compliments wearing it!",
                images: [require("../assets/images/rate_1.png")]
              };
              
              return (
                <Animated.View 
                  entering={FadeInDown.duration(400)}
                  className="mt-4"
                >
                  <Text className="font-lexend-bold text-sm text-black">{review.title}</Text>
                  
                  <View className="flex-row mt-1 gap-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Ionicons 
                        key={s} 
                        name="star" 
                        size={20} 
                        color={s <= review.rating ? "black" : "#E0E0E0"} 
                      />
                    ))}
                  </View>

                  <Text className="font-lexend text-[10px] text-gray-400 mt-2">
                    {review.user} • {review.date}
                  </Text>

                  <Text className="font-lexend text-xs text-black leading-5 mt-3">
                    {review.content}
                  </Text>

                  {review.images && review.images.length > 0 && (
                    <View className="flex-row mt-4 gap-x-2">
                      {review.images.map((img, idx) => (
                        <Image 
                          key={idx}
                          source={img} 
                          className="w-24 h-36 rounded-lg"
                          resizeMode="cover"
                        />
                      ))}
                    </View>
                  )}

                  <TouchableOpacity className="bg-gray-50 self-start px-6 py-2 rounded-full mt-6 mb-0">
                    <Text className="font-lexend-bold text-[11px] text-black">See More Reviews</Text>
                  </TouchableOpacity>
                </Animated.View>
              );
            })()}
          </Animated.View>
        </View>
      </ScrollView>

      {/* Product Details Modal */}
      <Modal
        visible={isDetailsModalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setIsDetailsModalVisible(false)}
      >
        <SafeAreaView className="flex-1 bg-white">
          {/* Modal Header */}
          <View className="flex-row items-center px-4 pt-5 pb-4 border-b border-gray-50">
            <Animated.View entering={FadeInDown.delay(100).duration(400)}>
              <TouchableOpacity 
                onPress={() => setIsDetailsModalVisible(false)}
                className="w-10 h-10 items-center justify-center rounded-full bg-white shadow-md shadow-black border border-gray-100"
              >
                <Ionicons name="chevron-back" size={24} color="black" />
              </TouchableOpacity>
            </Animated.View>

            <View className="flex-1 items-center mr-10">
              <Text className="font-lexend-bold text-xl text-black">{t('details')}</Text>
            </View>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-6">
            <Text className="font-lexend-bold text-2xl text-black mb-6">
              {product.title}
            </Text>

            <Text className="text-gray-500 font-lexend text-xs leading-6 mb-8">
              {product.description}
            </Text>

            {product.details && (
              <View className="mb-10">
                <Text className="font-lexend-bold text-gray-700 text-xs mb-4">Details:</Text>
                {product.details?.map((detail, idx) => (
                  <View key={idx} className="flex-row items-start mb-2 px-1">
                    <Text className="text-gray-400 mr-3 text-xs ">•</Text>
                    <Text className="text-gray-400 font-lexend text-xs leading-5 flex-1">
                      {detail}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* Size Chart Modal */}
      <Modal
        visible={isSizeChartVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsSizeChartVisible(false)}
      >
        <TouchableOpacity 
          activeOpacity={1} 
          onPress={() => setIsSizeChartVisible(false)}
          className="flex-1 justify-center items-center bg-black/40"
        >
          <BlurView intensity={25} tint="prominent" style={StyleSheet.absoluteFill} />
          
          <TouchableOpacity 
            activeOpacity={1} 
            className="w-[85%] bg-white rounded-[32px] p-6 shadow-2xl shadow-black"
          >
            {/* Header */}
            <View className="flex-row justify-between items-center mb-4">
              <View className="w-6" />
              <Text className="font-lexend-bold text-xl text-black">Size Chart</Text>
              <TouchableOpacity onPress={() => setIsSizeChartVisible(false)}>
                <Ionicons name="close" size={24} color="black" />
              </TouchableOpacity>
            </View>

            {/* Unit Toggle */}
            <View className="flex-row justify-center items-center mb-6">
              <TouchableOpacity onPress={() => setSizeUnit("CM")}>
                <Text className={`font-lexend-bold text-sm ${sizeUnit === "CM" ? "text-black border-b-2 border-black" : "text-gray-300"}`}>CM</Text>
              </TouchableOpacity>
              <Text className="mx-3 text-gray-300 font-lexend text-sm">|</Text>
              <TouchableOpacity onPress={() => setSizeUnit("INCHES")}>
                <Text className={`font-lexend-bold text-sm ${sizeUnit === "INCHES" ? "text-black border-b-2 border-black" : "text-gray-300"}`}>INCHES</Text>
              </TouchableOpacity>
            </View>

            {[
              { label: "Bust", key: "bust", tip: "measure the fullest part of bust" },
              { label: "Underbust", key: "underbust", tip: "measure the part under your chest" },
              { label: "Waist", key: "waist", tip: "measure the narrowest part of waist" },
              { label: "Hips", key: "hips", tip: "measure the fullest part of hips" }
            ].map((field, index) => (
              <View key={index} className="mb-4">
                <Text className="font-lexend-bold text-[12px] text-black mb-2">{field.label}</Text>
                <View className="flex-row items-center">
                  <TextInput
                    className="flex-1 h-10 bg-gray-50 rounded-xl px-4 font-lexend text-sm text-black"
                    placeholder="0"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="numeric"
                    value={measurements[field.key as keyof typeof measurements]}
                    onChangeText={(val) => setMeasurements(prev => ({ ...prev, [field.key]: val }))}
                  />
                  <Text className="ml-3 font-lexend text-[12px] text-gray-400">{sizeUnit === "CM" ? "cm" : "in"}</Text>
                </View>
                <Text className="mt-1 font-lexend text-[10px] text-gray-400">Tip : {field.tip}</Text>
              </View>
            ))}

            {/* Recommendation Button */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                setRecommendedSize("M"); // Matching user screenshot example
                setSelectedSize("M");
                setIsSizeChartVisible(false);
              }}
              className="bg-black w-full py-4 rounded-2xl items-center justify-center mt-4"
            >
              <Text className="text-white font-lexend-bold text-sm">See Recommendation</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Floating Bottom Bar */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white px-8 pt-6 pb-6 rounded-t-[32px] border-t border-gray-100"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -10 },
          shadowOpacity: 0.05,
          shadowRadius: 20,
          elevation: 15,
        }}
      >
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center gap-x-4">
            <Text className="font-lexend text-sm text-black">Qty</Text>
            <View className="flex-row items-center gap-x-4">
              <TouchableOpacity
                onPress={() => qty > 1 && setQty(qty - 1)}
                className="w-8 h-8 rounded-full bg-white items-center justify-center shadow-md shadow-black border border-gray-100"
              >
                <Ionicons name="remove" size={18} color="black" />
              </TouchableOpacity>
              <Text className="font-lexend-bold text-base w-4 text-center">
                {qty}
              </Text>
              <TouchableOpacity
                onPress={() => setQty(qty + 1)}
                className="w-8 h-8 rounded-full bg-white items-center justify-center shadow-md shadow-black border border-gray-100"
              >
                <Ionicons name="add" size={18} color="black" />
              </TouchableOpacity>
            </View>
          </View>

          <Text className="font-lexend-bold text-2xl text-black">
            {product.price}
          </Text>
        </View>

        {showSizeError && !selectedSize && (
          <Text className="font-lexend text-xs text-red-500 text-center mb-3">
            Please select a size first
          </Text>
        )}

        <TouchableOpacity
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handleAddToCart}
          activeOpacity={0.9}
        >
          <Animated.View
            style={animatedCartStyle}
            className="bg-black flex-row items-center justify-center py-4 rounded-full shadow-lg shadow-gray-400"
          >
            <Ionicons name="cart-outline" size={24} color="white" />
            <Text className="text-white font-lexend-bold text-lg ml-3">
              Add to cart
            </Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

    </SafeAreaView>

      {/* Loading Overlay */}
      <Modal visible={isLoading} transparent={true} animationType="fade">
        <BlurView intensity={50} tint="light" className="flex-1 items-center justify-center">
          <View className="bg-white/80 p-8 rounded-3xl items-center justify-center shadow-xl">
            <ActivityIndicator size="large" color="#000" />
            <Text className="font-lexend-bold mt-4 text-black">Adding to cart...</Text>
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
        <TouchableOpacity 
          activeOpacity={1} 
          onPress={() => setShowSuccessModal(false)}
          className="flex-1 items-center justify-center bg-black/40 px-6"
        >
          <Animated.View 
            entering={FadeInDown.duration(500)}
            className="bg-white w-full rounded-[48px] p-10 items-center shadow-2xl"
          >
            {/* Checkmark Circle */}
            <View className="w-20 h-20 rounded-full border-[3px] border-black items-center justify-center mb-8">
              <Ionicons name="checkmark" size={40} color="black" />
            </View>

            <Text className="font-lexend text-gray-500 text-lg text-center leading-7 mb-10 px-4">
              Your item has been added to cart
            </Text>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setShowSuccessModal(false)}
              className="bg-black w-[50%] py-3.5 rounded-full items-center justify-center shadow-lg"
            >
              <Text className="text-white font-lexend-bold text-base">Continue</Text>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

