import React from 'react';
import { Pressable, Text } from 'react-native';

export default function CategoryPill({ label, onPress }: any) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-white px-4 py-2 mr-2 rounded-full shadow-sm"
    >
      <Text className="text-gray-700 capitalize">{label}</Text>
    </Pressable>
  );
}
