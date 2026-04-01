import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useCartStore } from '../store/useCartStore';

export default function ProductCard({ product, onPress }: any) {
  const scale = useSharedValue(1);

  const { addToCart, decreaseQty, items } = useCartStore();

  const productId = String(product.id);
  const title = product.title;
  const price = product.price;

  const image = product.image;

  const item = items[productId];

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const addProduct = () => {
    addToCart(cartProduct);
  };
  const decreaseProduct = () => {
    decreaseQty(productId);
  };
  const cartProduct = {
    id: productId,
    title,
    price,
    image,
    brand: product.brand,
    rating: product.rating,
    tags: product.tags,
  };

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          flex: 1,
          marginBottom: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.08,
          shadowRadius: 10,
          elevation: 4,
        },
      ]}
      className="bg-white rounded-2xl p-3"
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => (scale.value = withSpring(0.97))}
        onPressOut={() => (scale.value = withSpring(1))}
        className="active:scale-95"
      >
        <Image
          source={{ uri: image }}
          resizeMode="cover"
          className="h-[150px] w-full rounded-xl bg-gray-100"
        />

        <Text
          numberOfLines={1}
          className="mt-2 text-gray-900 text-sm font-semibold"
        >
          {title}
        </Text>

        <Text className="text-gray-500 text-xs mt-0.5">{product.brand}</Text>

        <View className="flex-row items-center mt-1">
          <Ionicons name="star" size={14} color="#eab308" />
          <Text className="ml-1 text-yellow-500 text-xs font-medium">
            {product.rating}
          </Text>
        </View>

        <Text className="mt-1 text-black font-bold text-base">₹{price}</Text>
      </Pressable>

      {!item ? (
        <Pressable
          onPress={addProduct}
          className="bg-black rounded-xl py-2 mt-3 items-center active:scale-95 active:opacity-80"
        >
          <Text className="text-white font-semibold">Add to Cart</Text>
        </Pressable>
      ) : (
        <View className="mt-3 flex-row items-center justify-between bg-gray-100 rounded-xl px-3 py-2">
          <Pressable
            onPress={decreaseProduct}
            className="p-2 bg-white rounded-lg active:scale-90"
          >
            <Ionicons name="remove" size={16} color="#000" />
          </Pressable>

          <Text className="font-bold text-gray-900">{item.quantity}</Text>

          <Pressable
            onPress={addProduct}
            className="p-2 bg-white rounded-lg active:scale-90"
          >
            <Ionicons name="add" size={16} color="#000" />
          </Pressable>
        </View>
      )}
    </Animated.View>
  );
}
