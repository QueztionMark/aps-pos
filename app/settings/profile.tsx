import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth-store';
import { usePOSStore } from '@/store/pos-store';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const { userPreferences, updateUserPreferences } = usePOSStore();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const SettingRow = ({ 
    icon, 
    title, 
    value, 
    onPress, 
    showArrow = true 
  }: {
    icon: string;
    title: string;
    value?: string;
    onPress?: () => void;
    showArrow?: boolean;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center p-4 border-b border-border"
      activeOpacity={0.7}
    >
      <View className="w-10 h-10 bg-secondary rounded-full items-center justify-center mr-3">
        <Ionicons name={icon as any} size={20} color="#6b7280" />
      </View>
      <View className="flex-1">
        <Text className="text-foreground font-medium">{title}</Text>
        {value && (
          <Text className="text-sm text-muted-foreground mt-1">{value}</Text>
        )}
      </View>
      {showArrow && (
        <Ionicons name="chevron-forward" size={20} color="#6b7280" />
      )}
    </TouchableOpacity>
  );

  const SwitchRow = ({ 
    icon, 
    title, 
    description, 
    value, 
    onValueChange 
  }: {
    icon: string;
    title: string;
    description?: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
  }) => (
    <View className="flex-row items-center p-4 border-b border-border">
      <View className="w-10 h-10 bg-secondary rounded-full items-center justify-center mr-3">
        <Ionicons name={icon as any} size={20} color="#6b7280" />
      </View>
      <View className="flex-1">
        <Text className="text-foreground font-medium">{title}</Text>
        {description && (
          <Text className="text-sm text-muted-foreground mt-1">{description}</Text>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#e5e7eb', true: '#3b82f6' }}
        thumbColor={value ? '#ffffff' : '#f3f4f6'}
      />
    </View>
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
            Profile & Settings
          </Text>
          
          <View className="w-10" />
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* User Profile */}
        <View className="px-4 py-6">
          <View className="items-center">
            <View className="w-20 h-20 bg-primary rounded-full items-center justify-center mb-4">
              <Text className="text-2xl font-bold text-primary-foreground">
                {user?.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text className="text-xl font-bold text-foreground mb-1">
              {user?.name}
            </Text>
            <Text className="text-muted-foreground mb-2">
              {user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}
            </Text>
            <Text className="text-sm text-muted-foreground">
              {user?.email}
            </Text>
          </View>
        </View>

        {/* Account Settings */}
        <Card className="mx-4 mb-4">
          <CardContent className="p-0">
            <View className="p-4 border-b border-border">
              <Text className="text-lg font-semibold text-foreground">
                Account
              </Text>
            </View>
            <SettingRow
              icon="person"
              title="Edit Profile"
              value="Update your personal information"
              onPress={() => {
                // TODO: Navigate to edit profile
                console.log('Edit profile');
              }}
            />
            <SettingRow
              icon="key"
              title="Change Password"
              value="Update your password"
              onPress={() => {
                // TODO: Navigate to change password
                console.log('Change password');
              }}
            />
          </CardContent>
        </Card>

        {/* App Preferences */}
        <Card className="mx-4 mb-4">
          <CardContent className="p-0">
            <View className="p-4 border-b border-border">
              <Text className="text-lg font-semibold text-foreground">
                Preferences
              </Text>
            </View>
            
            <SwitchRow
              icon="finger-print"
              title="Biometric Authentication"
              description="Use fingerprint or face ID to login"
              value={userPreferences.biometricEnabled}
              onValueChange={(value) => 
                updateUserPreferences({ biometricEnabled: value })
              }
            />
            
            <SwitchRow
              icon="vibration"
              title="Haptic Feedback"
              description="Feel vibrations when interacting"
              value={userPreferences.hapticFeedback}
              onValueChange={(value) => 
                updateUserPreferences({ hapticFeedback: value })
              }
            />
            
            <SwitchRow
              icon="volume-high"
              title="Sound Effects"
              description="Play sounds for notifications"
              value={userPreferences.soundEnabled}
              onValueChange={(value) => 
                updateUserPreferences({ soundEnabled: value })
              }
            />

            <SettingRow
              icon="color-palette"
              title="Theme"
              value={userPreferences.theme === 'system' ? 'System' : 
                    userPreferences.theme === 'dark' ? 'Dark' : 'Light'}
              onPress={() => {
                // TODO: Show theme picker
                console.log('Change theme');
              }}
            />
            
            <SettingRow
              icon="language"
              title="Language"
              value={userPreferences.language === 'id' ? 'Bahasa Indonesia' : 'English'}
              onPress={() => {
                // TODO: Show language picker
                console.log('Change language');
              }}
            />
          </CardContent>
        </Card>

        {/* App Settings */}
        <Card className="mx-4 mb-4">
          <CardContent className="p-0">
            <View className="p-4 border-b border-border">
              <Text className="text-lg font-semibold text-foreground">
                System
              </Text>
            </View>
            
            <SettingRow
              icon="print"
              title="Printer Settings"
              value="Configure receipt printer"
              onPress={() => router.push('/settings/printer')}
            />
            
            <SettingRow
              icon="time"
              title="Auto Logout"
              value={`${userPreferences.autoLogout} minutes`}
              onPress={() => {
                // TODO: Show auto logout picker
                console.log('Change auto logout');
              }}
            />
            
            <SettingRow
              icon="sync"
              title="Data Sync"
              value="Sync data with server"
              onPress={() => {
                // TODO: Trigger manual sync
                console.log('Manual sync');
              }}
            />
          </CardContent>
        </Card>

        {/* Support */}
        <Card className="mx-4 mb-6">
          <CardContent className="p-0">
            <View className="p-4 border-b border-border">
              <Text className="text-lg font-semibold text-foreground">
                Support
              </Text>
            </View>
            
            <SettingRow
              icon="help-circle"
              title="Help & FAQ"
              value="Get help and find answers"
              onPress={() => {
                // TODO: Navigate to help
                console.log('Help');
              }}
            />
            
            <SettingRow
              icon="mail"
              title="Contact Support"
              value="Get in touch with our team"
              onPress={() => {
                // TODO: Contact support
                console.log('Contact support');
              }}
            />
            
            <SettingRow
              icon="information-circle"
              title="About"
              value="App version and info"
              onPress={() => {
                // TODO: Show about
                console.log('About');
              }}
            />
          </CardContent>
        </Card>

        {/* Logout Button */}
        <View className="px-4 pb-6">
          <Button
            variant="destructive"
            size="lg"
            onPress={handleLogout}
          >
            Logout
          </Button>
        </View>
      </ScrollView>
    </View>
  );
}
