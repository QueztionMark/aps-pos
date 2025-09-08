import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePOSStore } from '@/store/pos-store';
import { formatCurrency } from '@/lib/utils';

export default function CartScreen() {
  const {
    cartItems,
    removeFromCart,
    updateCartItemQuantity,
    clearCart,
    getCartTotal,
    selectedTable,
    orderType,
  } = usePOSStore();

  const [isProcessing, setIsProcessing] = useState(false);

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      Alert.alert(
        'Remove Item',
        'Are you sure you want to remove this item?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Remove',
            style: 'destructive',
            onPress: () => {
              removeFromCart(itemId);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            },
          },
        ]
      );
    } else {
      updateCartItemQuantity(itemId, newQuantity);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to clear all items from the cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearCart();
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          },
        },
      ]
    );
  };

  const handleProceedToPayment = () => {
    if (cartItems.length === 0) {
      Alert.alert('Error', 'Cart is empty');
      return;
    }

    if (orderType === 'dine-in' && !selectedTable) {
      Alert.alert('Error', 'Please select a table for dine-in orders');
      return;
    }

    setIsProcessing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      router.push('/pos/payment');
    }, 500);
  };

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <View className="flex-1 bg-background justify-center items-center px-6">
        <StatusBar style="auto" />
        
        <Ionicons name="cart-outline" size={80} color="#9ca3af" />
        <Text className="text-2xl font-semibold text-foreground mt-4 mb-2">
          Cart is Empty
        </Text>
        <Text className="text-muted-foreground text-center mb-6">
          Add items to your cart to continue with the order
        </Text>
        
        <Button onPress={() => router.back()}>
          Back to Menu
        </Button>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="px-4 py-3 bg-card border-b border-border">
        <View className="flex-row justify-between items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center"
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </TouchableOpacity>
          
          <View className="flex-1 items-center">
            <Text className="text-xl font-bold text-foreground">
              Order Cart
            </Text>
            <Text className="text-sm text-muted-foreground">
              {orderType === 'dine-in' && selectedTable
                ? `Table ${selectedTable.number}`
                : orderType.charAt(0).toUpperCase() + orderType.slice(1)}
            </Text>
          </View>
          
          <TouchableOpacity
            onPress={handleClearCart}
            className="w-10 h-10 items-center justify-center"
          >
            <Ionicons name="trash-outline" size={24} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {cartItems.map((cartItem) => (
          <Card key={cartItem.id} className="mb-3">
            <CardContent className="p-4">
              <View className="flex-row">
                {cartItem.menuItem.image ? (
                  <Image
                    source={{ uri: cartItem.menuItem.image }}
                    className="w-16 h-16 rounded-lg mr-3"
                  />
                ) : (
                  <View className="w-16 h-16 bg-muted rounded-lg mr-3 items-center justify-center">
                    <Ionicons name="image" size={24} color="#9ca3af" />
                  </View>
                )}
                
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-foreground">
                    {cartItem.menuItem.name}
                  </Text>
                  <Text className="text-sm text-muted-foreground">
                    {formatCurrency(cartItem.menuItem.price)} each
                  </Text>
                  
                  {cartItem.notes && (
                    <Text className="text-sm text-muted-foreground mt-1">
                      Note: {cartItem.notes}
                    </Text>
                  )}
                  
                  <View className="flex-row justify-between items-center mt-2">
                    <View className="flex-row items-center">
                      <TouchableOpacity
                        onPress={() => handleQuantityChange(cartItem.id, cartItem.quantity - 1)}
                        className="w-8 h-8 bg-secondary rounded-full items-center justify-center"
                      >
                        <Ionicons name="remove" size={16} color="#374151" />
                      </TouchableOpacity>
                      
                      <Text className="mx-4 text-lg font-semibold text-foreground">
                        {cartItem.quantity}
                      </Text>
                      
                      <TouchableOpacity
                        onPress={() => handleQuantityChange(cartItem.id, cartItem.quantity + 1)}
                        className="w-8 h-8 bg-secondary rounded-full items-center justify-center"
                      >
                        <Ionicons name="add" size={16} color="#374151" />
                      </TouchableOpacity>
                    </View>
                    
                    <Text className="text-lg font-bold text-primary">
                      {formatCurrency(cartItem.menuItem.price * cartItem.quantity)}
                    </Text>
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>
        ))}
      </ScrollView>

      {/* Order Summary */}
      <View className="bg-card border-t border-border p-4">
        <View className="space-y-2 mb-4">
          <View className="flex-row justify-between">
            <Text className="text-foreground">Subtotal</Text>
            <Text className="text-foreground">{formatCurrency(subtotal)}</Text>
          </View>
          
          <View className="flex-row justify-between">
            <Text className="text-foreground">Tax (10%)</Text>
            <Text className="text-foreground">{formatCurrency(tax)}</Text>
          </View>
          
          <View className="border-t border-border pt-2">
            <View className="flex-row justify-between">
              <Text className="text-lg font-bold text-foreground">Total</Text>
              <Text className="text-lg font-bold text-primary">
                {formatCurrency(total)}
              </Text>
            </View>
          </View>
        </View>
        
        <Button
          size="lg"
          onPress={handleProceedToPayment}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : 'Proceed to Payment'}
        </Button>
      </View>
    </View>
  );
}
