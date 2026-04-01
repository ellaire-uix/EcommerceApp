import React from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchProductsByCategory } from '../service/api';
import ProductCard from '../Components/ProductCard';

export default function CategoryScreen({ route, navigation }: any) {
  const { category, title } = route.params;

  const { data, isLoading } = useQuery({
    queryKey: ['category', category],
    queryFn: () => fetchProductsByCategory(category),
  });

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#000" />
        <Text className="mt-2 text-gray-500">
          Loading {title || 'products'}...
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <View className="px-4 pt-4 pb-2">
        <Text className="text-2xl font-bold text-black">
          {title || 'Category'}
        </Text>
        <Text className="text-gray-500 mt-1">Browse products</Text>
      </View>

      <FlatList
        data={data || []}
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
