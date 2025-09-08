export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  available: boolean;
  preparationTime: number; // in minutes
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  order: number;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
  modifications?: string[];
}

export interface Order {
  id: string;
  tableNumber?: string;
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  customerName?: string;
  customerPhone?: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface Table {
  id: string;
  number: string;
  capacity: number;
  isOccupied: boolean;
  currentOrderId?: string;
  x: number; // Position on floor plan
  y: number;
}

export interface Staff {
  id: string;
  name: string;
  role: 'admin' | 'cashier' | 'kitchen' | 'server';
  email: string;
  phone: string;
  isActive: boolean;
  permissions: string[];
}

export interface Sale {
  id: string;
  orderId: string;
  amount: number;
  paymentMethod: 'cash' | 'card' | 'digital';
  timestamp: string;
  staffId: string;
}

export interface Inventory {
  id: string;
  itemName: string;
  currentStock: number;
  minimumStock: number;
  unit: string;
  cost: number;
  lastRestocked: string;
}

export interface PrinterConfig {
  name: string;
  type: 'thermal' | 'inkjet';
  connection: 'bluetooth' | 'usb' | 'wifi';
  address: string;
  paperSize: number;
}

export interface UserPrefs {
  theme: 'light' | 'dark' | 'system';
  language: 'id' | 'en';
  biometricEnabled: boolean;
  hapticFeedback: boolean;
  soundEnabled: boolean;
  autoLogout: number; // in minutes
}

export type PaymentMethod = 'cash' | 'card' | 'digital' | 'split';

export interface Payment {
  method: PaymentMethod;
  amount: number;
  reference?: string;
}
