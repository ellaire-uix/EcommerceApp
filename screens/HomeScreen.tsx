import React from 'react';
import {
  View,
  FlatList,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts, fetchCategories } from '../service/api';
import ProductCard from '../Components/ProductCard';

export default function HomeScreen({ navigation }: any) {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  // 🔥 Better Loading UI
  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#000" />
        <Text className="mt-2 text-gray-500">Loading products...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <View className="px-4 pt-4 pb-2">
        <Text className="text-2xl font-bold text-black">Discover</Text>
        <Text className="text-gray-500 mt-1">Find your favorite products</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4 py-2"
      >
        {categories?.map((cat: any, index: number) => {
          const categoryName = cat.name;
          const categorySlug = cat.slug;

          return (
            <Pressable
              key={index}
              onPress={() =>
                navigation.navigate('Category', {
                  category: categorySlug,
                  title: categoryName,
                })
              }
              className="bg-white px-4 py-2 mr-3 rounded-full shadow-sm active:scale-95"
            >
              <Text className="text-gray-700 font-medium">{categoryName}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <FlatList
        data={products || []}
        numColumns={2}
        keyExtractor={(item, index) => (item?.id ?? index).toString()}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingTop: 8,
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('Product', { product: item })}
          />
        )}
      />
    </View>
  );
}
