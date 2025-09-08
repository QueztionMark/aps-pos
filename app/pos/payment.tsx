import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePOSStore } from '@/store/pos-store';
import { formatCurrency } from '@/lib/utils';
import { PaymentMethod } from '@/types';

const paymentMethods = [
  { id: 'cash', name: 'Cash', icon: 'cash' },
  { id: 'card', name: 'Card', icon: 'card' },
  { id: 'digital', name: 'Digital Wallet', icon: 'phone-portrait' },
];

export default function PaymentScreen() {
  const {
    cartItems,
    getCartTotal,
    clearCart,
    selectedTable,
    orderType,
  } = usePOSStore();

  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('cash');
  const [cashAmount, setCashAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const cashAmountNumber = parseFloat(cashAmount) || 0;
  const change = cashAmountNumber - total;

  const handlePayment = async () => {
    if (selectedPayment === 'cash') {
      if (cashAmountNumber < total) {
        Alert.alert('Error', 'Cash amount is insufficient');
        return;
      }
    }

    setIsProcessing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate order ID
      const newOrderId = `ORD-${Date.now()}`;
      setOrderId(newOrderId);

      // TODO: Save order to database
      console.log('Order created:', {
        id: newOrderId,
        items: cartItems,
        total,
        paymentMethod: selectedPayment,
        table: selectedTable,
        type: orderType,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setShowSuccessModal(true);
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', 'Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    clearCart();
    router.replace('/(tabs)');
  };

  const QuickCashButton = ({ amount }: { amount: number }) => (
    <TouchableOpacity
      onPress={() => setCashAmount(amount.toString())}
      className="bg-secondary rounded-lg p-3 flex-1 items-center mx-1"
      activeOpacity={0.7}
    >
      <Text className="font-semibold text-foreground">
        {formatCurrency(amount)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="px-4 py-3 bg-card border-b border-border">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center"
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </TouchableOpacity>
          
          <Text className="flex-1 text-xl font-bold text-foreground text-center">
            Payment
          </Text>
          
          <View className="w-10" />
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {/* Order Summary */}
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>
              <Text className="text-lg font-semibold text-foreground">
                Order Summary
              </Text>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-foreground">Items ({cartItems.length})</Text>
                <Text className="text-foreground">{formatCurrency(subtotal)}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-foreground">Tax (10%)</Text>
                <Text className="text-foreground">{formatCurrency(tax)}</Text>
              </View>
              <View className="border-t border-border pt-2">
                <View className="flex-row justify-between">
                  <Text className="text-xl font-bold text-foreground">Total</Text>
                  <Text className="text-xl font-bold text-primary">
                    {formatCurrency(total)}
                  </Text>
                </View>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>
              <Text className="text-lg font-semibold text-foreground">
                Payment Method
              </Text>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <View className="space-y-2">
              {paymentMethods.map((method) => (
                <TouchableOpacity
                  key={method.id}
                  onPress={() => setSelectedPayment(method.id as PaymentMethod)}
                  className={`flex-row items-center p-3 rounded-lg border ${
                    selectedPayment === method.id
                      ? 'bg-primary border-primary'
                      : 'bg-background border-border'
                  }`}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={method.icon as any}
                    size={24}
                    color={selectedPayment === method.id ? 'white' : '#374151'}
                  />
                  <Text
                    className={`ml-3 font-medium ${
                      selectedPayment === method.id
                        ? 'text-primary-foreground'
                        : 'text-foreground'
                    }`}
                  >
                    {method.name}
                  </Text>
                  {selectedPayment === method.id && (
                    <View className="ml-auto">
                      <Ionicons name="checkmark-circle" size={20} color="white" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* Cash Payment Details */}
        {selectedPayment === 'cash' && (
          <Card className="mb-4">
            <CardHeader>
              <CardTitle>
                <Text className="text-lg font-semibold text-foreground">
                  Cash Payment
                </Text>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Input
                label="Cash Amount"
                placeholder="0"
                value={cashAmount}
                onChangeText={setCashAmount}
                keyboardType="numeric"
                className="mb-4"
              />
              
              {/* Quick Cash Buttons */}
              <Text className="text-sm font-medium text-foreground mb-2">
                Quick Amount
              </Text>
              <View className="flex-row mb-4">
                <QuickCashButton amount={Math.ceil(total / 1000) * 1000} />
                <QuickCashButton amount={Math.ceil(total / 10000) * 10000} />
                <QuickCashButton amount={100000} />
              </View>

              {cashAmount && cashAmountNumber >= total && (
                <View className="bg-secondary rounded-lg p-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-lg font-semibold text-foreground">
                      Change
                    </Text>
                    <Text className="text-xl font-bold text-green-600">
                      {formatCurrency(change)}
                    </Text>
                  </View>
                </View>
              )}
            </CardContent>
          </Card>
        )}
      </ScrollView>

      {/* Process Payment Button */}
      <View className="bg-card border-t border-border p-4">
        <Button
          size="lg"
          onPress={handlePayment}
          disabled={
            isProcessing ||
            (selectedPayment === 'cash' && cashAmountNumber < total)
          }
        >
          {isProcessing ? 'Processing Payment...' : `Pay ${formatCurrency(total)}`}
        </Button>
      </View>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        animationType="fade"
        transparent
        onRequestClose={handleSuccessClose}
      >
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-card rounded-lg p-6 mx-6 items-center">
            <View className="w-16 h-16 bg-green-100 rounded-full items-center justify-center mb-4">
              <Ionicons name="checkmark-circle" size={40} color="#22c55e" />
            </View>
            
            <Text className="text-2xl font-bold text-foreground mb-2">
              Payment Successful!
            </Text>
            
            <Text className="text-muted-foreground text-center mb-4">
              Order #{orderId} has been created successfully
            </Text>
            
            <View className="bg-secondary rounded-lg p-4 w-full mb-4">
              <View className="flex-row justify-between mb-2">
                <Text className="text-foreground">Total Paid</Text>
                <Text className="font-semibold text-foreground">
                  {formatCurrency(total)}
                </Text>
              </View>
              
              {selectedPayment === 'cash' && change > 0 && (
                <View className="flex-row justify-between">
                  <Text className="text-foreground">Change</Text>
                  <Text className="font-semibold text-green-600">
                    {formatCurrency(change)}
                  </Text>
                </View>
              )}
            </View>
            
            <View className="flex-row space-x-2 w-full">
              <Button
                variant="outline"
                onPress={() => router.push('/pos/receipt')}
                className="flex-1"
              >
                Print Receipt
              </Button>
              
              <Button onPress={handleSuccessClose} className="flex-1">
                Done
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
