import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { MenuItem, Category } from '@/types';

// Mock data - same as in cashier screen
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
    name: 'Latte',
    description: 'Coffee with steamed milk',
    price: 40000,
    category: '1',
    available: false,
    preparationTime: 5,
  },
  {
    id: '4',
    name: 'Nasi Goreng',
    description: 'Indonesian fried rice',
    price: 45000,
    category: '2',
    available: true,
    preparationTime: 15,
  },
  {
    id: '5',
    name: 'Sandwich',
    description: 'Grilled chicken sandwich',
    price: 35000,
    category: '3',
    available: true,
    preparationTime: 10,
  },
];

export default function MenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredItems = mockMenuItems.filter(
    item => item.category === selectedCategory
  );

  const handleToggleAvailability = (itemId: string) => {
    Alert.alert(
      'Toggle Availability',
      'Are you sure you want to change the availability of this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            // TODO: Update item availability
            console.log('Toggle availability for item:', itemId);
          },
        },
      ]
    );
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
    <Card className={`mb-3 ${viewMode === 'grid' ? 'w-[48%]' : 'w-full'}`}>
      <CardContent className="p-4">
        <View className="relative">
          {item.image ? (
            <Image
              source={{ uri: item.image }}
              className="w-full h-24 rounded-lg mb-3"
            />
          ) : (
            <View className="w-full h-24 bg-muted rounded-lg mb-3 items-center justify-center">
              <Ionicons name="image" size={32} color="#9ca3af" />
            </View>
          )}

          {/* Availability Badge */}
          <View
            className={`absolute top-2 right-2 px-2 py-1 rounded-full ${
              item.available ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            <Text className="text-xs text-white font-medium">
              {item.available ? 'Available' : 'Unavailable'}
            </Text>
          </View>
        </View>

        <Text className="text-lg font-semibold text-foreground mb-1">
          {item.name}
        </Text>
        
        <Text className="text-sm text-muted-foreground mb-2">
          {item.description}
        </Text>

        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-lg font-bold text-primary">
            {formatCurrency(item.price)}
          </Text>
          <Text className="text-xs text-muted-foreground">
            ~{item.preparationTime} min
          </Text>
        </View>

        <View className="flex-row space-x-2">
          <Button
            variant="outline"
            size="sm"
            onPress={() => router.push(`/menu/items/${item.id}`)}
            className="flex-1"
          >
            Edit
          </Button>
          
          <TouchableOpacity
            onPress={() => handleToggleAvailability(item.id)}
            className={`flex-1 items-center justify-center rounded-md py-2 ${
              item.available
                ? 'bg-red-500'
                : 'bg-green-500'
            }`}
            activeOpacity={0.7}
          >
            <Text className="text-sm font-medium text-white">
              {item.available ? 'Disable' : 'Enable'}
            </Text>
          </TouchableOpacity>
        </View>
      </CardContent>
    </Card>
  );

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="px-4 py-3 bg-card border-b border-border">
        <View className="flex-row justify-between items-center">
          <Text className="text-2xl font-bold text-foreground">
            Menu Management
          </Text>
          
          <View className="flex-row space-x-2">
            <TouchableOpacity
              onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="w-10 h-10 bg-secondary rounded-lg items-center justify-center"
            >
              <Ionicons
                name={viewMode === 'grid' ? 'list' : 'grid'}
                size={20}
                color="#6b7280"
              />
            </TouchableOpacity>
            
            <Button
              size="sm"
              onPress={() => router.push('/menu/items/new')}
            >
              Add Item
            </Button>
          </View>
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
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-semibold text-foreground">
            {mockCategories.find(c => c.id === selectedCategory)?.name} Items
          </Text>
          <Text className="text-sm text-muted-foreground">
            {filteredItems.length} items
          </Text>
        </View>

        {filteredItems.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <Ionicons name="restaurant-outline" size={80} color="#9ca3af" />
            <Text className="text-xl font-semibold text-foreground mt-4 mb-2">
              No Items Found
            </Text>
            <Text className="text-muted-foreground text-center mb-6">
              No menu items in this category yet
            </Text>
            <Button onPress={() => router.push('/menu/items/new')}>
              Add First Item
            </Button>
          </View>
        ) : (
          <FlatList
            data={filteredItems}
            renderItem={({ item }) => <MenuItemCard item={item} />}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
            numColumns={viewMode === 'grid' ? 2 : 1}
            columnWrapperStyle={viewMode === 'grid' ? { justifyContent: 'space-between' } : undefined}
            key={viewMode} // Force re-render when view mode changes
          />
        )}
      </View>

      {/* Floating Action Button for Categories */}
      <TouchableOpacity
        onPress={() => router.push('/menu/categories')}
        className="absolute bottom-6 right-6 w-14 h-14 bg-primary rounded-full items-center justify-center shadow-lg"
        activeOpacity={0.8}
      >
        <Ionicons name="folder-outline" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
