import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  Dimensions,
  Modal
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useLanguage } from "../context/LanguageContext";
import { useWishlist } from "../context/WishlistContext";
import { products as allProducts } from "../data/products";

const { width } = Dimensions.get("window");
const cardWidth = (width - 40 - 15) / 2;

export default function FavoritesScreen() {
  const router = useRouter();
  const { t, setHideBottomNav } = useLanguage();
  const { favorites, toggleFavorite } = useWishlist();
  
  // Gunakan useMemo agar tidak menghitung ulang filter jika favorites tidak berubah
  const products = React.useMemo(() => 
    allProducts.filter(p => favorites.includes(p.id)),
    [favorites]
  );
  
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [showUnlikeModal, setShowUnlikeModal] = useState(false);

  useEffect(() => {
    setHideBottomNav(isEditing);
    return () => setHideBottomNav(false);
  }, [isEditing]);

  const toggleSelection = (id: number) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleUnlike = () => {
    selectedItems.forEach(id => {
      toggleFavorite(id);
    });
    setIsEditing(false);
    setSelectedItems([]);
    setShowUnlikeModal(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="px-5 pt-5 pb-4 flex-row items-center justify-between">
        <View className="w-10" />

        <Text className="font-lexend-bold text-xl text-black">{t('favorites')}</Text>

        {products.length > 0 ? (
          <TouchableOpacity 
            onPress={() => {
              setIsEditing(!isEditing);
              setSelectedItems([]);
            }}
            activeOpacity={0.7}
          >
            <Text className="font-lexend text-xs text-gray-400 underline uppercase tracking-widest">
              {isEditing ? t('done') : t('edit')}
            </Text>
          </TouchableOpacity>
        ) : (
          <View className="w-10" />
        )}
      </View>

      {products.length === 0 ? (
        <View className="flex-1 items-center justify-center px-10 pb-20">
          <View className="w-24 h-24 rounded-full border-2 border-gray-200 items-center justify-center mb-6">
            <Ionicons name="heart-outline" size={40} color="#E5E7EB" />
          </View>
          <Text className="font-lexend text-sm text-gray-300 text-center">
            {t('wishlist_empty')}
          </Text>
        </View>
      ) : (
        <ScrollView 
          showsVerticalScrollIndicator={false} 
          className="flex-1 px-5 pt-6"
          contentContainerStyle={{ paddingBottom: isEditing ? 120 : 40 }}
        >
          <View className="flex-row flex-wrap justify-between">
            {products.map((item) => (
              <TouchableOpacity
                key={item.id}
                className="mb-8"
                style={{ width: cardWidth }}
                activeOpacity={0.8}
                onPress={() => {
                  if (isEditing) {
                    toggleSelection(item.id);
                  } else {
                    router.push({
                      pathname: "/product-detail",
                      params: { id: item.id }
                    });
                  }
                }}
              >
                <View className={`w-full h-56 bg-[#f8f9fa] rounded-[24px] mb-3 relative overflow-hidden items-center justify-center border border-gray-50 ${item.modelImage ? 'p-0' : 'p-2'}`}>
                  <Image
                    source={item.modelImage || item.image}
                    className="w-full h-full"
                    resizeMode={item.modelImage ? "cover" : "contain"}
                    style={{ 
                      transform: [{ scale: item.modelImage ? (item.modelScale || 1.0) : (item.scale || 1.0) }],
                      ...(item.modelImage ? { transformOrigin: 'top' } : {})
                    }}
                  />
                  
                  {isEditing && (
                    <View 
                      className="absolute top-3 right-3 w-6 h-6 rounded-full border-2 border-black items-center justify-center bg-white"
                    >
                      {selectedItems.includes(item.id) && (
                        <View className="w-3.5 h-3.5 rounded-full bg-black" />
                      )}
                    </View>
                  )}
                </View>
                <Text className="font-lexend text-[13px] text-black mb-1 px-1" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="font-lexend-bold text-sm text-black px-1">
                  {item.price}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}

      {/* Bottom Selection Bar */}
      {isEditing && products.length > 0 && (
        <View 
          className="absolute bottom-10 left-5 right-5 flex-row items-center justify-between"
        >
          <View className="flex-row items-center">
            <TouchableOpacity 
              onPress={() => {
                if (selectedItems.length === products.length) {
                  setSelectedItems([]);
                } else {
                  setSelectedItems(products.map(p => p.id));
                }
              }}
              className="w-6 h-6 rounded-full border-2 border-black items-center justify-center bg-white mr-3"
            >
              {selectedItems.length === products.length && (
                <View className="w-3.5 h-3.5 rounded-full bg-black" />
              )}
            </TouchableOpacity>
            <Text className="font-lexend text-[13px] text-black">
              {t('selected')} {selectedItems.length} / {products.length}
            </Text>
          </View>

          <TouchableOpacity 
            onPress={() => setShowUnlikeModal(true)}
            className="bg-white border border-gray-100 py-3.5 px-10 rounded-full shadow-2xl shadow-black"
            style={{
              elevation: 10,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.1,
              shadowRadius: 20,
            }}
          >
            <Text className="font-lexend-bold text-sm text-black">{t('unlike')}</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Confirmation Modal */}
      <Modal
        transparent={true}
        visible={showUnlikeModal}
        animationType="fade"
        onRequestClose={() => setShowUnlikeModal(false)}
      >
        <View className="flex-1 bg-black/40 justify-center items-center px-8">
          <View 
            className="bg-white rounded-[40px] p-10 w-full items-center"
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 20 },
              shadowOpacity: 0.1,
              shadowRadius: 30,
              elevation: 20,
            }}
          >
            <Text className="font-lexend text-md text-gray-400 text-center leading-6 mb-10">
              {t('unlike_confirm')}
            </Text>

            <View className="flex-row w-full justify-between px-2">
              <TouchableOpacity 
                onPress={() => setShowUnlikeModal(false)}
                className="bg-white py-4 rounded-full border border-gray-50 shadow-lg"
                style={{ 
                  width: '46%',
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.05,
                  shadowRadius: 10,
                  elevation: 2
                }}
              >
                <Text className="font-lexend-bold text-sm text-black text-center">{t('no')}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                onPress={handleUnlike}
                className="bg-black py-4 rounded-full shadow-xl"
                style={{ 
                  width: '46%',
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 10 },
                  shadowOpacity: 0.2,
                  shadowRadius: 15,
                  elevation: 5
                }}
              >
                <Text className="font-lexend-bold text-sm text-white text-center">{t('yes')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
