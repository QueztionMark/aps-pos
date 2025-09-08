import React, { useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth-store';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, authenticateWithBiometrics, biometricSupported, checkBiometricSupport } = useAuthStore();

  React.useEffect(() => {
    checkBiometricSupport();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      const success = await login(email, password);
      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        Alert.alert('Error', 'Invalid email or password');
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      const success = await authenticateWithBiometrics();
      
      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', 'Biometric authentication failed');
    }
  };

  return (
    <ScrollView className="flex-1 bg-background">
      <StatusBar style="auto" />
      <View className="flex-1 justify-center px-6 py-12">
        <View className="items-center mb-8">
          <Text className="text-3xl font-bold text-foreground mb-2">
            APS POS Mobile
          </Text>
          <Text className="text-lg text-muted-foreground text-center">
            Restaurant Management System
          </Text>
        </View>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>
              <Text className="text-2xl font-semibold text-foreground">
                Sign In
              </Text>
            </CardTitle>
            <CardDescription>
              <Text className="text-muted-foreground">
                Enter your credentials to access the POS system
              </Text>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Email"
              placeholder="admin@restaurant.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            
            <Input
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="password"
            />
            
            <Button
              size="lg"
              onPress={handleLogin}
              disabled={isLoading}
              className="mt-6"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>

            {biometricSupported && (
              <Button
                variant="outline"
                size="lg"
                onPress={handleBiometricLogin}
                className="mt-2"
              >
                Use Biometric Authentication
              </Button>
            )}
          </CardContent>
        </Card>

        <View className="items-center">
          <Button
            variant="ghost"
            onPress={() => router.push('/(auth)/forgot-password')}
          >
            Forgot Password?
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}
