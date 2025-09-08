import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatDate } from '@/lib/utils';

const { width } = Dimensions.get('window');

// Mock data for reports
const todaySales = {
  totalRevenue: 2850000,
  totalOrders: 45,
  averageOrderValue: 63333,
  totalCustomers: 42,
};

const salesData = [
  { time: '08:00', amount: 150000 },
  { time: '10:00', amount: 280000 },
  { time: '12:00', amount: 450000 },
  { time: '14:00', amount: 320000 },
  { time: '16:00', amount: 380000 },
  { time: '18:00', amount: 520000 },
  { time: '20:00', amount: 750000 },
];

const topItems = [
  { name: 'Cappuccino', quantity: 24, revenue: 840000 },
  { name: 'Nasi Goreng', quantity: 18, revenue: 810000 },
  { name: 'Espresso', quantity: 20, revenue: 500000 },
  { name: 'Sandwich', quantity: 12, revenue: 420000 },
];

const recentOrders = [
  { id: 'ORD-045', time: '19:45', amount: 82500, status: 'completed' },
  { id: 'ORD-044', time: '19:32', amount: 45000, status: 'completed' },
  { id: 'ORD-043', time: '19:15', amount: 125000, status: 'completed' },
];

export default function ReportsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today');

  const PeriodButton = ({ period, label }: { period: string; label: string }) => (
    <TouchableOpacity
      onPress={() => setSelectedPeriod(period as any)}
      className={`px-4 py-2 rounded-full mr-2 ${
        selectedPeriod === period
          ? 'bg-primary'
          : 'bg-secondary border border-border'
      }`}
      activeOpacity={0.7}
    >
      <Text
        className={`font-medium ${
          selectedPeriod === period
            ? 'text-primary-foreground'
            : 'text-foreground'
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const StatCard = ({ 
    title, 
    value, 
    icon, 
    trend, 
    trendValue 
  }: { 
    title: string; 
    value: string; 
    icon: string; 
    trend?: 'up' | 'down'; 
    trendValue?: string;
  }) => (
    <Card className="flex-1 mx-1">
      <CardContent className="p-4">
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-1">
            <Text className="text-sm text-muted-foreground">{title}</Text>
            <Text className="text-lg font-bold text-foreground">{value}</Text>
          </View>
          <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center">
            <Ionicons name={icon as any} size={20} color="#3b82f6" />
          </View>
        </View>
        {trend && trendValue && (
          <View className="flex-row items-center">
            <Ionicons
              name={trend === 'up' ? 'trending-up' : 'trending-down'}
              size={16}
              color={trend === 'up' ? '#10b981' : '#ef4444'}
            />
            <Text
              className={`text-sm ml-1 ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {trendValue}
            </Text>
          </View>
        )}
      </CardContent>
    </Card>
  );

  const SimpleChart = () => (
    <View className="h-32 bg-secondary rounded-lg p-4 justify-end">
      <View className="flex-row items-end justify-between h-20">
        {salesData.map((data, index) => (
          <View key={index} className="items-center">
            <View
              className="bg-primary rounded-t-sm mb-2"
              style={{
                height: (data.amount / 750000) * 60,
                width: (width - 80) / salesData.length - 8,
              }}
            />
            <Text className="text-xs text-muted-foreground">{data.time}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="px-4 py-3 bg-card border-b border-border">
        <View className="flex-row justify-between items-center">
          <Text className="text-2xl font-bold text-foreground">
            Reports & Analytics
          </Text>
          <Button
            variant="outline"
            size="sm"
            onPress={() => {
              // TODO: Export report
              console.log('Export report');
            }}
          >
            Export
          </Button>
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Period Filter */}
        <View className="px-4 py-3">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            <PeriodButton period="today" label="Today" />
            <PeriodButton period="week" label="This Week" />
            <PeriodButton period="month" label="This Month" />
          </ScrollView>
        </View>

        {/* Key Metrics */}
        <View className="px-4 mb-4">
          <Text className="text-lg font-semibold text-foreground mb-3">
            Key Metrics
          </Text>
          <View className="flex-row mb-3">
            <StatCard
              title="Total Revenue"
              value={formatCurrency(todaySales.totalRevenue)}
              icon="cash"
              trend="up"
              trendValue="+12%"
            />
            <StatCard
              title="Total Orders"
              value={todaySales.totalOrders.toString()}
              icon="receipt"
              trend="up"
              trendValue="+8%"
            />
          </View>
          <View className="flex-row">
            <StatCard
              title="Average Order"
              value={formatCurrency(todaySales.averageOrderValue)}
              icon="trending-up"
              trend="up"
              trendValue="+5%"
            />
            <StatCard
              title="Customers"
              value={todaySales.totalCustomers.toString()}
              icon="people"
              trend="down"
              trendValue="-3%"
            />
          </View>
        </View>

        {/* Sales Chart */}
        <View className="px-4 mb-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <Text className="text-lg font-semibold text-foreground">
                  Sales Trend
                </Text>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SimpleChart />
            </CardContent>
          </Card>
        </View>

        {/* Top Selling Items */}
        <View className="px-4 mb-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <Text className="text-lg font-semibold text-foreground">
                  Top Selling Items
                </Text>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {topItems.map((item, index) => (
                <View
                  key={index}
                  className="flex-row justify-between items-center py-2 border-b border-border last:border-b-0"
                >
                  <View className="flex-1">
                    <Text className="font-medium text-foreground">
                      {item.name}
                    </Text>
                    <Text className="text-sm text-muted-foreground">
                      {item.quantity} sold
                    </Text>
                  </View>
                  <Text className="font-semibold text-primary">
                    {formatCurrency(item.revenue)}
                  </Text>
                </View>
              ))}
            </CardContent>
          </Card>
        </View>

        {/* Recent Orders */}
        <View className="px-4 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <View className="flex-row justify-between items-center">
                  <Text className="text-lg font-semibold text-foreground">
                    Recent Orders
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      // TODO: Navigate to orders
                      console.log('View all orders');
                    }}
                  >
                    <Text className="text-primary font-medium">View All</Text>
                  </TouchableOpacity>
                </View>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentOrders.map((order, index) => (
                <View
                  key={index}
                  className="flex-row justify-between items-center py-2 border-b border-border last:border-b-0"
                >
                  <View className="flex-1">
                    <Text className="font-medium text-foreground">
                      {order.id}
                    </Text>
                    <Text className="text-sm text-muted-foreground">
                      {order.time}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="font-semibold text-foreground">
                      {formatCurrency(order.amount)}
                    </Text>
                    <View className="flex-row items-center">
                      <View className="w-2 h-2 bg-green-500 rounded-full mr-1" />
                      <Text className="text-xs text-green-600 capitalize">
                        {order.status}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </CardContent>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}
