import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePOSStore } from '@/store/pos-store';
import { formatCurrency, formatDate, formatTime } from '@/lib/utils';

export default function ReceiptScreen() {
  const { cartItems, getCartTotal, selectedTable, orderType } = usePOSStore();

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const orderDate = new Date();
  const orderId = `ORD-${Date.now()}`;

  const generateReceiptHTML = () => {
    return `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; max-width: 300px; margin: 0 auto; padding: 10px; }
            .header { text-align: center; margin-bottom: 20px; }
            .order-info { margin: 15px 0; }
            .items { margin: 15px 0; }
            .item { display: flex; justify-content: space-between; margin: 5px 0; }
            .totals { border-top: 1px solid #000; margin-top: 15px; padding-top: 10px; }
            .total-line { display: flex; justify-content: space-between; margin: 5px 0; }
            .final-total { font-weight: bold; font-size: 1.1em; }
            .footer { text-align: center; margin-top: 20px; font-size: 0.9em; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>APS RESTAURANT</h2>
            <p>Jl. Sudirman No. 123<br>Jakarta, Indonesia<br>Tel: (021) 123-4567</p>
          </div>
          
          <div class="order-info">
            <p><strong>Order ID:</strong> ${orderId}</p>
            <p><strong>Date:</strong> ${formatDate(orderDate)}</p>
            <p><strong>Time:</strong> ${formatTime(orderDate)}</p>
            <p><strong>Type:</strong> ${orderType === 'dine-in' && selectedTable ? `Dine-in (Table ${selectedTable.number})` : orderType.charAt(0).toUpperCase() + orderType.slice(1)}</p>
          </div>
          
          <div class="items">
            <p><strong>Items:</strong></p>
            ${cartItems.map(item => `
              <div class="item">
                <span>${item.menuItem.name} x${item.quantity}</span>
                <span>${formatCurrency(item.menuItem.price * item.quantity)}</span>
              </div>
            `).join('')}
          </div>
          
          <div class="totals">
            <div class="total-line">
              <span>Subtotal:</span>
              <span>${formatCurrency(subtotal)}</span>
            </div>
            <div class="total-line">
              <span>Tax (10%):</span>
              <span>${formatCurrency(tax)}</span>
            </div>
            <div class="total-line final-total">
              <span>Total:</span>
              <span>${formatCurrency(total)}</span>
            </div>
          </div>
          
          <div class="footer">
            <p>Thank you for your visit!</p>
            <p>Please come again</p>
          </div>
        </body>
      </html>
    `;
  };

  const handlePrintReceipt = async () => {
    try {
      const html = generateReceiptHTML();
      await Print.printAsync({
        html,
        width: 216, // 80mm thermal printer width
        height: 279, // A4 height
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to print receipt');
      console.error('Print error:', error);
    }
  };

  const handleShareReceipt = async () => {
    try {
      const html = generateReceiptHTML();
      const { uri } = await Print.printToFileAsync({ html });
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Share Receipt',
        });
      } else {
        Alert.alert('Error', 'Sharing is not available on this device');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to share receipt');
      console.error('Share error:', error);
    }
  };

  const handleEmailReceipt = async () => {
    try {
      const receiptText = `
APS RESTAURANT
Receipt #${orderId}

Date: ${formatDate(orderDate)}
Time: ${formatTime(orderDate)}
Type: ${orderType === 'dine-in' && selectedTable ? `Dine-in (Table ${selectedTable.number})` : orderType.charAt(0).toUpperCase() + orderType.slice(1)}

Items:
${cartItems.map(item => `${item.menuItem.name} x${item.quantity} - ${formatCurrency(item.menuItem.price * item.quantity)}`).join('\n')}

Subtotal: ${formatCurrency(subtotal)}
Tax (10%): ${formatCurrency(tax)}
Total: ${formatCurrency(total)}

Thank you for your visit!
      `.trim();

      await Share.share({
        message: receiptText,
        title: `Receipt #${orderId}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share receipt via email');
      console.error('Email error:', error);
    }
  };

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
            Receipt
          </Text>
          
          <View className="w-10" />
        </View>
      </View>

      <ScrollView className="flex-1 px-4 py-4">
        {/* Receipt Preview */}
        <Card className="mb-4">
          <CardContent className="p-6">
            {/* Restaurant Header */}
            <View className="items-center mb-6">
              <Text className="text-2xl font-bold text-foreground mb-2">
                APS RESTAURANT
              </Text>
              <Text className="text-sm text-muted-foreground text-center">
                Jl. Sudirman No. 123{'\n'}Jakarta, Indonesia{'\n'}Tel: (021) 123-4567
              </Text>
            </View>

            {/* Order Info */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-foreground mb-2">
                Order Information
              </Text>
              <View className="space-y-1">
                <View className="flex-row justify-between">
                  <Text className="text-muted-foreground">Order ID:</Text>
                  <Text className="text-foreground font-medium">{orderId}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted-foreground">Date:</Text>
                  <Text className="text-foreground">{formatDate(orderDate)}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted-foreground">Time:</Text>
                  <Text className="text-foreground">{formatTime(orderDate)}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted-foreground">Type:</Text>
                  <Text className="text-foreground">
                    {orderType === 'dine-in' && selectedTable
                      ? `Dine-in (Table ${selectedTable.number})`
                      : orderType.charAt(0).toUpperCase() + orderType.slice(1)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Items */}
            <View className="mb-6">
              <Text className="text-lg font-semibold text-foreground mb-2">
                Items Ordered
              </Text>
              {cartItems.map((item, index) => (
                <View key={index} className="flex-row justify-between py-2">
                  <View className="flex-1">
                    <Text className="text-foreground font-medium">
                      {item.menuItem.name}
                    </Text>
                    <Text className="text-sm text-muted-foreground">
                      {formatCurrency(item.menuItem.price)} x {item.quantity}
                    </Text>
                  </View>
                  <Text className="text-foreground font-medium">
                    {formatCurrency(item.menuItem.price * item.quantity)}
                  </Text>
                </View>
              ))}
            </View>

            {/* Totals */}
            <View className="border-t border-border pt-4">
              <View className="flex-row justify-between py-1">
                <Text className="text-foreground">Subtotal:</Text>
                <Text className="text-foreground">{formatCurrency(subtotal)}</Text>
              </View>
              <View className="flex-row justify-between py-1">
                <Text className="text-foreground">Tax (10%):</Text>
                <Text className="text-foreground">{formatCurrency(tax)}</Text>
              </View>
              <View className="flex-row justify-between py-2 border-t border-border">
                <Text className="text-lg font-bold text-foreground">Total:</Text>
                <Text className="text-lg font-bold text-primary">
                  {formatCurrency(total)}
                </Text>
              </View>
            </View>

            {/* Footer */}
            <View className="items-center mt-6 pt-4 border-t border-border">
              <Text className="text-foreground font-medium mb-1">
                Thank you for your visit!
              </Text>
              <Text className="text-muted-foreground">
                Please come again
              </Text>
            </View>
          </CardContent>
        </Card>
      </ScrollView>

      {/* Action Buttons */}
      <View className="bg-card border-t border-border p-4 space-y-3">
        <View className="flex-row space-x-3">
          <Button
            variant="outline"
            onPress={handleEmailReceipt}
            className="flex-1"
          >
            <Ionicons name="share-outline" size={16} color="#374151" />
            <Text className="ml-2">Share</Text>
          </Button>
          
          <Button
            variant="outline"
            onPress={handleShareReceipt}
            className="flex-1"
          >
            <Ionicons name="download-outline" size={16} color="#374151" />
            <Text className="ml-2">Save PDF</Text>
          </Button>
        </View>
        
        <Button
          size="lg"
          onPress={handlePrintReceipt}
        >
          <Ionicons name="print" size={20} color="white" />
          <Text className="ml-2 text-white font-medium">Print Receipt</Text>
        </Button>
      </View>
    </View>
  );
}
