import React, { useEffect } from 'react';
import { View, Text, Alert } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/auth-store';

export default function HomeScreen() {
  const { isAuthenticated, user, checkBiometricSupport } = useAuthStore();

  useEffect(() => {
    checkBiometricSupport();
  }, []);

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <View className="flex-1 bg-background justify-center items-center px-6">
      <Text className="text-3xl font-bold text-foreground mb-4">
        Welcome to APS POS
      </Text>
      <Text className="text-lg text-muted-foreground text-center mb-8">
        Hello {user?.name}! Ready to serve customers today?
      </Text>
      
      <View className="w-full space-y-4">
        <View className="bg-card rounded-lg p-4 border border-border">
          <Text className="text-lg font-semibold text-foreground mb-2">
            Quick Actions
          </Text>
          <Text className="text-muted-foreground">
            • Start taking orders with the POS system
          </Text>
          <Text className="text-muted-foreground">
            • View today's sales and reports
          </Text>
          <Text className="text-muted-foreground">
            • Manage menu items and categories
          </Text>
        </View>

        <View className="bg-primary rounded-lg p-4">
          <Text className="text-xl font-bold text-primary-foreground mb-2">
            Start POS
          </Text>
          <Text className="text-primary-foreground">
            Tap the POS tab to begin taking orders
          </Text>
        </View>
      </View>
    </View>
  );
}
