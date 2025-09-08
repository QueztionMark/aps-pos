import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, MenuItem, Table, PrinterConfig, UserPrefs, Order } from '@/types';

interface POSStore {
  // Cart state
  cartItems: CartItem[];
  selectedTable: Table | null;
  orderType: 'dine-in' | 'takeaway' | 'delivery';
  
  // UI state
  isOffline: boolean;
  currentOrder: Order | null;
  
  // Settings
  printerSettings: PrinterConfig | null;
  userPreferences: UserPrefs;
  
  // Actions
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setSelectedTable: (table: Table | null) => void;
  setOrderType: (type: 'dine-in' | 'takeaway' | 'delivery') => void;
  setOfflineStatus: (status: boolean) => void;
  updateUserPreferences: (prefs: Partial<UserPrefs>) => void;
  setPrinterSettings: (config: PrinterConfig) => void;
  
  // Computed values
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

export const usePOSStore = create<POSStore>()(
  persist(
    (set, get) => ({
      // Initial state
      cartItems: [],
      selectedTable: null,
      orderType: 'dine-in',
      isOffline: false,
      currentOrder: null,
      printerSettings: null,
      userPreferences: {
        theme: 'system',
        language: 'id',
        biometricEnabled: true,
        hapticFeedback: true,
        soundEnabled: true,
        autoLogout: 30,
      },

      // Actions
      addToCart: (item: MenuItem, quantity = 1) => {
        set((state) => {
          const existingItem = state.cartItems.find(
            (cartItem) => cartItem.id === item.id
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((cartItem) =>
                cartItem.id === item.id
                  ? { ...cartItem, quantity: cartItem.quantity + quantity }
                  : cartItem
              ),
            };
          }

          const newCartItem: CartItem = {
            id: item.id,
            menuItem: item,
            quantity,
          };

          return {
            cartItems: [...state.cartItems, newCartItem],
          };
        });
      },

      removeFromCart: (itemId: string) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== itemId),
        }));
      },

      updateCartItemQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId);
          return;
        }

        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ cartItems: [], selectedTable: null });
      },

      setSelectedTable: (table: Table | null) => {
        set({ selectedTable: table });
        if (table) {
          set({ orderType: 'dine-in' });
        }
      },

      setOrderType: (type: 'dine-in' | 'takeaway' | 'delivery') => {
        set({ orderType: type });
        if (type !== 'dine-in') {
          set({ selectedTable: null });
        }
      },

      setOfflineStatus: (status: boolean) => {
        set({ isOffline: status });
      },

      updateUserPreferences: (prefs: Partial<UserPrefs>) => {
        set((state) => ({
          userPreferences: { ...state.userPreferences, ...prefs },
        }));
      },

      setPrinterSettings: (config: PrinterConfig) => {
        set({ printerSettings: config });
      },

      // Computed values
      getCartTotal: () => {
        const { cartItems } = get();
        return cartItems.reduce(
          (total, item) => total + item.menuItem.price * item.quantity,
          0
        );
      },

      getCartItemCount: () => {
        const { cartItems } = get();
        return cartItems.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'pos-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        userPreferences: state.userPreferences,
        printerSettings: state.printerSettings,
      }),
    }
  )
);
