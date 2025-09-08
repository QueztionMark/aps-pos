import React from 'react';
import { View, Text } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/ui/button';

export default function POSTabScreen() {
  return (
    <View className="flex-1 bg-background justify-center items-center px-6">
      <Text className="text-2xl font-bold text-foreground mb-4">
        Point of Sale
      </Text>
      <Text className="text-muted-foreground text-center mb-8">
        Start taking orders and managing your restaurant operations
      </Text>
      
      <View className="w-full space-y-4">
        <Button
          size="lg"
          onPress={() => router.push('/pos/cashier')}
        >
          Open Cashier
        </Button>
        
        <Button
          variant="outline"
          size="lg"
          onPress={() => router.push('/pos/cart')}
        >
          View Current Cart
        </Button>
      </View>
    </View>
  );
}
