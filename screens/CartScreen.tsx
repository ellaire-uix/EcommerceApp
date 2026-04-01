import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useCartStore } from '../store/useCartStore';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CartItem from '../Components/CartItem';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../types/navigation';

export default function CartScreen() {
  const items = useCartStore(state => state.items);
  const insets = useSafeAreaInsets();

  const cartItems = Object.values(items);
  const navigation = useNavigation<NavigationProp>();
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center px-6">
        <View className="bg-white p-8 rounded-full shadow-sm mb-6">
          <Ionicons name="cart-outline" size={60} color="#CBD5E1" />
        </View>
        <Text className="text-gray-900 text-xl font-bold">
          Your cart is empty
        </Text>
        <Text className="text-gray-500 mt-2 text-center text-base">
          Looks like you haven't added anything to your cart yet.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={cartItems}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 150 + insets.bottom,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('Product', {
                product: item,
              })
            }
            className="active:scale-[0.98]"
          >
            <CartItem item={item} />
          </Pressable>
        )}
      />
      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="absolute bottom-0 left-0 right-0 bg-white px-5 pt-4 border-t border-gray-100 shadow-xl"
      >
        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-gray-600 font-medium">Subtotal</Text>
          <Text className="text-xl font-bold text-black">
            ₹{total.toFixed(2)}
          </Text>
        </View>

        <Pressable className="bg-black rounded-2xl py-4 items-center active:opacity-80 active:scale-95">
          <Text className="text-white font-bold text-lg">
            Proceed to Checkout
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
