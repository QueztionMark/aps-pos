import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatTime } from '@/lib/utils';
import { Order } from '@/types';

// Mock orders data
const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    tableNumber: '5',
    orderType: 'dine-in',
    items: [],
    subtotal: 75000,
    tax: 7500,
    total: 82500,
    status: 'preparing',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    customerName: 'John Doe',
  },
  {
    id: 'ORD-002',
    orderType: 'takeaway',
    items: [],
    subtotal: 45000,
    tax: 4500,
    total: 49500,
    status: 'ready',
    createdAt: new Date(Date.now() - 600000).toISOString(), // 10 minutes ago
    updatedAt: new Date().toISOString(),
    customerName: 'Jane Smith',
    customerPhone: '+628123456789',
  },
  {
    id: 'ORD-003',
    tableNumber: '2',
    orderType: 'dine-in',
    items: [],
    subtotal: 125000,
    tax: 12500,
    total: 137500,
    status: 'served',
    createdAt: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
    updatedAt: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
    customerName: 'Bob Wilson',
  },
];

const statusColors = {
  pending: '#f59e0b',
  preparing: '#3b82f6',
  ready: '#10b981',
  served: '#6b7280',
  cancelled: '#ef4444',
};

const statusIcons = {
  pending: 'time-outline',
  preparing: 'restaurant-outline',
  ready: 'checkmark-circle-outline',
  served: 'checkmark-done-outline',
  cancelled: 'close-circle-outline',
};

export default function OrdersScreen() {
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all');

  const filteredOrders = selectedStatus === 'all' 
    ? mockOrders 
    : mockOrders.filter(order => order.status === selectedStatus);

  const statusCounts = {
    all: mockOrders.length,
    pending: mockOrders.filter(o => o.status === 'pending').length,
    preparing: mockOrders.filter(o => o.status === 'preparing').length,
    ready: mockOrders.filter(o => o.status === 'ready').length,
    served: mockOrders.filter(o => o.status === 'served').length,
  };

  const StatusButton = ({ status, label }: { status: string; label: string }) => (
    <TouchableOpacity
      onPress={() => setSelectedStatus(status)}
      className={`px-4 py-2 rounded-full mr-2 ${
        selectedStatus === status
          ? 'bg-primary'
          : 'bg-secondary border border-border'
      }`}
      activeOpacity={0.7}
    >
      <Text
        className={`font-medium ${
          selectedStatus === status
            ? 'text-primary-foreground'
            : 'text-foreground'
        }`}
      >
        {label} ({status === 'all' ? statusCounts.all : statusCounts[status as keyof typeof statusCounts]})
      </Text>
    </TouchableOpacity>
  );

  const OrderCard = ({ order }: { order: Order }) => (
    <Card className="mb-3">
      <CardContent className="p-4">
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-1">
            <Text className="text-lg font-bold text-foreground">
              {order.id}
            </Text>
            <Text className="text-sm text-muted-foreground">
              {order.orderType === 'dine-in' && order.tableNumber
                ? `Table ${order.tableNumber}`
                : order.orderType.charAt(0).toUpperCase() + order.orderType.slice(1)}
            </Text>
            {order.customerName && (
              <Text className="text-sm text-muted-foreground">
                {order.customerName}
              </Text>
            )}
          </View>
          
          <View className="items-end">
            <View
              className="flex-row items-center px-2 py-1 rounded-full"
              style={{ backgroundColor: statusColors[order.status] + '20' }}
            >
              <Ionicons
                name={statusIcons[order.status] as any}
                size={16}
                color={statusColors[order.status]}
              />
              <Text
                className="ml-1 text-xs font-medium capitalize"
                style={{ color: statusColors[order.status] }}
              >
                {order.status}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row justify-between items-center mb-3">
          <Text className="text-xl font-bold text-primary">
            {formatCurrency(order.total)}
          </Text>
          <Text className="text-sm text-muted-foreground">
            {formatTime(order.createdAt)}
          </Text>
        </View>

        <View className="flex-row space-x-2">
          <Button
            variant="outline"
            size="sm"
            onPress={() => router.push(`/orders/${order.id}`)}
            className="flex-1"
          >
            View Details
          </Button>
          
          {order.status === 'preparing' && (
            <Button
              size="sm"
              onPress={() => {
                // TODO: Update order status
                console.log('Mark as ready:', order.id);
              }}
              className="flex-1"
            >
              Mark Ready
            </Button>
          )}
          
          {order.status === 'ready' && (
            <Button
              size="sm"
              onPress={() => {
                // TODO: Update order status
                console.log('Mark as served:', order.id);
              }}
              className="flex-1"
            >
              Mark Served
            </Button>
          )}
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
            Orders
          </Text>
          <Button
            size="sm"
            onPress={() => router.push('/pos/cashier')}
          >
            New Order
          </Button>
        </View>
      </View>

      {/* Status Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
      >
        <StatusButton status="all" label="All" />
        <StatusButton status="pending" label="Pending" />
        <StatusButton status="preparing" label="Preparing" />
        <StatusButton status="ready" label="Ready" />
        <StatusButton status="served" label="Served" />
      </ScrollView>

      {/* Orders List */}
      <View className="flex-1 px-4">
        {filteredOrders.length === 0 ? (
          <View className="flex-1 justify-center items-center">
            <Ionicons name="receipt-outline" size={80} color="#9ca3af" />
            <Text className="text-xl font-semibold text-foreground mt-4 mb-2">
              No Orders Found
            </Text>
            <Text className="text-muted-foreground text-center">
              {selectedStatus === 'all'
                ? 'No orders available'
                : `No ${selectedStatus} orders found`}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredOrders}
            renderItem={({ item }) => <OrderCard order={item} />}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </View>
  );
}
