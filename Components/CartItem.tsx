import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useCartStore } from '../store/useCartStore';

export default function CartItem({ item }: any) {
  const { addToCart, decreaseQty } = useCartStore();

  const handleAddToCart = () => addToCart(item);
  const handleDecreaseQty = () => decreaseQty(item.id);

  return (
    <View className="flex-row items-center bg-white p-4 mb-3 rounded-2xl border border-gray-100">
      <Image
        source={{ uri: item.image }}
        resizeMode="cover"
        className="h-20 w-20 rounded-xl bg-gray-100"
      />
      <View className="flex-1 ml-4 justify-between">
        <View>
          <Text
            numberOfLines={1}
            className="text-gray-900 text-sm font-semibold"
          >
            {item.title}
          </Text>

          <Text className="font-bold text-black mt-1">₹{item.price}</Text>
        </View>

        <View className="flex-row items-center mt-3">
          <View className="flex-row items-center bg-gray-50 rounded-xl px-2 py-1 border border-gray-200">
            <Pressable
              onPress={handleDecreaseQty}
              className="p-2 bg-white rounded-lg active:scale-90"
            >
              <Ionicons name="remove" size={14} color="#000" />
            </Pressable>

            <Text className="mx-4 font-bold text-gray-800">
              {item.quantity}
            </Text>

            <Pressable
              onPress={handleAddToCart}
              className="p-2 bg-white rounded-lg active:scale-90"
            >
              <Ionicons name="add" size={14} color="#000" />
            </Pressable>
          </View>
        </View>
      </View>
      <View className="ml-3 items-end justify-between h-20">
        <Text numberOfLines={1} className="text-gray-400 text-xs">
          {item.brand}
        </Text>

        <View className="flex-row items-center">
          <Ionicons name="star" size={12} color="#eab308" />
          <Text className="ml-1 text-gray-600 text-xs font-medium">
            {item.rating}
          </Text>
        </View>

        <View className="items-end">
          <Text className="text-gray-400 text-xs">Total</Text>
          <Text className="font-bold text-black text-sm">
            ₹{(item.price * item.quantity).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
}
