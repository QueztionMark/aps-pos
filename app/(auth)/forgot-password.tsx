import React, { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      // TODO: Implement password reset with Supabase
      await new Promise(resolve => setTimeout(resolve, 2000)); // Mock delay
      
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        'Reset Link Sent',
        'We have sent a password reset link to your email address.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', 'Failed to send reset link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-background">
      <StatusBar style="auto" />
      <View className="flex-1 justify-center px-6 py-12">
        <View className="items-center mb-8">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Reset Password
          </Text>
          <Text className="text-lg text-muted-foreground text-center">
            Enter your email to receive a reset link
          </Text>
        </View>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>
              <Text className="text-2xl font-semibold text-foreground">
                Forgot Password
              </Text>
            </CardTitle>
            <CardDescription>
              <Text className="text-muted-foreground">
                We'll send you a link to reset your password
              </Text>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              label="Email Address"
              placeholder="admin@restaurant.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            
            <Button
              size="lg"
              onPress={handleResetPassword}
              disabled={isLoading}
              className="mt-6"
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </Button>
          </CardContent>
        </Card>

        <View className="items-center">
          <Button
            variant="ghost"
            onPress={() => router.back()}
          >
            Back to Login
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
