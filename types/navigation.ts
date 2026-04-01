import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp, RouteProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  HomeStack: undefined;
  CartStack: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Category: { category: string; title: string };
  Product: { product: any };
};

export type CartStackParamList = {
  'Your Cart': undefined;
  Product: { product: any };
};

export type MainTabParamList = {
  Shop: undefined;
  Cart: undefined;
};

export type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList>,
  NativeStackNavigationProp<HomeStackParamList & CartStackParamList>
>;
