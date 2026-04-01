import React from 'react';
import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCartStore } from '../store/useCartStore';

export default function ProductScreen({ route }: any) {
  const { product } = route.params;
  const insets = useSafeAreaInsets();

  const { addToCart, items } = useCartStore();

  const productId = product.id;
  const title = product.name || product.title;

  const image = product.thumbnail || product.images?.[0];

  const item = items[productId];
  const brand = product.brand;
  const tags = product.tags;
  const description = product.description;
  const rating = product.rating;
  const reviews = product.reviews || [];

  const reviewCount = reviews.length;

  const ratingValue =
    reviewCount > 0
      ? (
          reviews.reduce((acc: number, r: any) => acc + (r.rating || 0), 0) /
          reviewCount
        ).toFixed(1)
      : null;
  const cartProduct = {
    id: productId,
    title,
    price: product.price,
    image,
    brand,
    tags,
    description,
    rating,
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}
      >
        <Image
          source={{ uri: image }}
          resizeMode="cover"
          className="w-full h-[320px] bg-gray-100"
        />

        <View className="p-5">
          <View>
            <Text className="text-2xl font-bold text-gray-900">{title}</Text>
            {brand && (
              <Text className="text-gray-500 font-semibold mt-1 tracking-wider uppercase text-xs">
                {brand}
              </Text>
            )}
          </View>

          <View className="mt-3">
            <Text className="text-gray-800 font-semibold text-lg mb-2">
              Ratings & Reviews
            </Text>

            {ratingValue ? (
              <View className="flex-row items-center">
                <View className="flex-row items-center bg-yellow-50 px-2 py-1 rounded-lg">
                  <Ionicons name="star" size={16} color="#eab308" />
                  <Text className="ml-1 font-bold text-gray-800">
                    {ratingValue}
                  </Text>
                </View>

                <Text className="ml-3 text-gray-500 text-sm">
                  Based on {reviewCount} reviews
                </Text>
              </View>
            ) : (
              <Text className="text-gray-400 text-sm">No reviews yet</Text>
            )}
          </View>

          <Text className="text-3xl font-bold text-black mt-4">
            ₹{product.price}
          </Text>
          <View className="mt-3">
            <Text className="text-gray-800 font-semibold text-lg mb-2">
              Tags
            </Text>

            <View className="flex-row flex-wrap gap-2">
              {tags?.map((tag: string) => (
                <View
                  key={tag}
                  className="bg-gray-100 px-3 py-1 rounded-full shadow-sm mb-2"
                >
                  <Text className="text-xs text-gray-700 font-semibold">
                    {tag}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <Text className="text-gray-800 font-semibold text-lg mb-2">
            Description
          </Text>
          <Text className="text-gray-600 leading-6 text-sm mb-10">
            {description ||
              'No description available for this lucky find! This premium product is picked just for you with the highest standards of quality.'}
          </Text>
        </View>
        <View className="mt-5">
          <Text className="text-gray-900 font-semibold text-lg mb-3 ml-2">
            Top Reviews
          </Text>

          {reviews.slice(0, 2).map((r: any, index: number) => (
            <View key={index} className=" rounded-2xl p-4 mb-3 ">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="font-semibold text-gray-900">
                  {r.reviewerName}
                </Text>

                <Text className="text-xs text-gray-400">
                  {new Date(r.date).toLocaleDateString()}
                </Text>
              </View>

              <View className="flex-row items-center mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Ionicons
                    key={i}
                    name={i < r.rating ? 'star' : 'star-outline'}
                    size={14}
                    color={i < r.rating ? '#eab308' : '#D1D5DB'}
                    style={{ marginRight: 2 }}
                  />
                ))}

                <Text className="ml-2 text-gray-600 text-xs">{r.rating}.0</Text>
              </View>

              <Text className="text-gray-700 text-sm leading-5">
                {r.comment}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="absolute bottom-0 left-0 right-0 bg-white px-5 pt-4 border-t border-gray-100 shadow-xl"
      >
        {!item ? (
          <Pressable
            onPress={() => addToCart(cartProduct)}
            className="bg-black rounded-2xl py-4 flex-row items-center justify-center active:scale-95 active:opacity-80"
          >
            <Ionicons name="cart" size={20} color="#fff" />
            <Text className="text-white font-bold text-lg ml-2">
              Add to Cart
            </Text>
          </Pressable>
        ) : (
          <View className="bg-gray-100 rounded-2xl py-4 items-center">
            <Text className="text-gray-800 font-bold text-lg">
              Already in Cart ({item.quantity})
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
