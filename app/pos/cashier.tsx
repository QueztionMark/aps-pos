import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  FlatList,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePOSStore } from '@/store/pos-store';
import { formatCurrency } from '@/lib/utils';
import { MenuItem, Category } from '@/types';

// Mock data
const mockCategories: Category[] = [
  { id: '1', name: 'Coffee', description: 'Hot & Cold Coffee', icon: 'cafe', order: 1 },
  { id: '2', name: 'Food', description: 'Main Dishes', icon: 'restaurant', order: 2 },
  { id: '3', name: 'Snacks', description: 'Light Snacks', icon: 'pizza', order: 3 },
  { id: '4', name: 'Drinks', description: 'Beverages', icon: 'wine', order: 4 },
];

const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Espresso',
    description: 'Strong Italian coffee',
    price: 25000,
    category: '1',
    available: true,
    preparationTime: 3,
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Espresso with steamed milk',
    price: 35000,
    category: '1',
    available: true,
    preparationTime: 5,
  },
  {
    id: '3',
    name: 'Nasi Goreng',
    description: 'Indonesian fried rice',
    price: 45000,
    category: '2',
    available: true,
    preparationTime: 15,
  },
  {
    id: '4',
    name: 'Sandwich',
    description: 'Grilled chicken sandwich',
    price: 35000,
    category: '3',
    available: true,
    preparationTime: 10,
  },
];

export default function CashierScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const { 
    cartItems, 
    addToCart, 
    getCartTotal, 
    getCartItemCount,
    selectedTable,
    orderType 
  } = usePOSStore();

  const filteredItems = mockMenuItems.filter(
    item => item.category === selectedCategory && item.available
  );

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Error', 'Cart is empty');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/pos/cart');
  };

  const CategoryButton = ({ category }: { category: Category }) => (
    <TouchableOpacity
      onPress={() => setSelectedCategory(category.id)}
      className={`p-4 rounded-lg mx-2 min-w-[100px] items-center ${
        selectedCategory === category.id
          ? 'bg-primary'
          : 'bg-secondary border border-border'
      }`}
      activeOpacity={0.7}
    >
      <Ionicons
        name={category.icon as any}
        size={24}
        color={selectedCategory === category.id ? 'white' : '#6b7280'}
      />
      <Text
        className={`mt-2 text-sm font-medium ${
          selectedCategory === category.id
            ? 'text-primary-foreground'
            : 'text-foreground'
        }`}
      >
        {category.name}
      </Text>
    </TouchableOpacity>
  );

  const MenuItemCard = ({ item }: { item: MenuItem }) => (
    <TouchableOpacity
      onPress={() => handleAddToCart(item)}
      className="bg-card border border-border rounded-lg p-4 mb-3"
      activeOpacity={0.7}
    >
      <View className="flex-row">
        {item.image ? (
          <Image
            source={{ uri: item.image }}
            className="w-16 h-16 rounded-lg mr-3"
          />
        ) : (
          <View className="w-16 h-16 bg-muted rounded-lg mr-3 items-center justify-center">
            <Ionicons name="image" size={24} color="#9ca3af" />
          </View>
        )}
        
        <View className="flex-1">
          <Text className="text-lg font-semibold text-foreground">
            {item.name}
          </Text>
          <Text className="text-sm text-muted-foreground mt-1">
            {item.description}
          </Text>
          <View className="flex-row justify-between items-center mt-2">
            <Text className="text-lg font-bold text-primary">
              {formatCurrency(item.price)}
            </Text>
            <Text className="text-xs text-muted-foreground">
              ~{item.preparationTime} min
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="px-4 py-3 bg-card border-b border-border">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-2xl font-bold text-foreground">
              POS Cashier
            </Text>
            <Text className="text-sm text-muted-foreground">
              {orderType === 'dine-in' && selectedTable
                ? `Table ${selectedTable.number}`
                : orderType.charAt(0).toUpperCase() + orderType.slice(1)}
            </Text>
          </View>
          
          <TouchableOpacity
            onPress={() => router.push('/settings/profile')}
            className="w-10 h-10 bg-secondary rounded-full items-center justify-center"
          >
            <Ionicons name="person" size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View className="py-3">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {mockCategories.map(category => (
            <CategoryButton key={category.id} category={category} />
          ))}
        </ScrollView>
      </View>

      {/* Menu Items */}
      <View className="flex-1 px-4">
        <FlatList
          data={filteredItems}
          renderItem={({ item }) => <MenuItemCard item={item} />}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>

      {/* Cart Summary & Checkout */}
      {cartItems.length > 0 && (
        <View className="absolute bottom-0 left-0 right-0 bg-card border-t border-border p-4">
          <View className="flex-row items-center justify-between mb-3">
            <View>
              <Text className="text-lg font-semibold text-foreground">
                {getCartItemCount()} items
              </Text>
              <Text className="text-2xl font-bold text-primary">
                {formatCurrency(getCartTotal())}
              </Text>
            </View>
            
            <TouchableOpacity
              onPress={() => router.push('/pos/cart')}
              className="bg-secondary rounded-lg p-3"
            >
              <Ionicons name="list" size={20} color="#6b7280" />
            </TouchableOpacity>
          </View>
          
          <Button size="lg" onPress={handleCheckout}>
            Proceed to Cart
          </Button>
        </View>
      )}
    </View>
  );
}
