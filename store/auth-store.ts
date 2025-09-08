import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import { Staff } from '@/types';

interface AuthState {
  user: Staff | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  biometricSupported: boolean;
  biometricTypes: LocalAuthentication.AuthenticationType[];
  
  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  authenticateWithBiometrics: () => Promise<boolean>;
  checkBiometricSupport: () => Promise<void>;
  setUser: (user: Staff) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      biometricSupported: false,
      biometricTypes: [],

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        try {
          // TODO: Implement actual authentication with Supabase
          // Mock authentication for now
          const mockUser: Staff = {
            id: '1',
            name: 'Admin User',
            role: 'admin',
            email,
            phone: '+628123456789',
            isActive: true,
            permissions: ['read', 'write', 'admin'],
          };

          set({
            user: mockUser,
            isAuthenticated: true,
            isLoading: false,
          });

          return true;
        } catch (error) {
          console.error('Login error:', error);
          set({ isLoading: false });
          return false;
        }
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },

      authenticateWithBiometrics: async () => {
        try {
          const { biometricSupported } = get();
          if (!biometricSupported) {
            return false;
          }

          const result = await LocalAuthentication.authenticateAsync({
            promptMessage: 'Authenticate to access APS POS',
            cancelLabel: 'Cancel',
            fallbackLabel: 'Use Password',
          });

          if (result.success) {
            // If biometric authentication is successful, set authenticated state
            const storedUser = get().user;
            if (storedUser) {
              set({ isAuthenticated: true });
              return true;
            }
          }

          return false;
        } catch (error) {
          console.error('Biometric authentication error:', error);
          return false;
        }
      },

      checkBiometricSupport: async () => {
        try {
          const compatible = await LocalAuthentication.hasHardwareAsync();
          const enrolled = await LocalAuthentication.isEnrolledAsync();
          const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

          set({
            biometricSupported: compatible && enrolled,
            biometricTypes: types,
          });
        } catch (error) {
          console.error('Biometric support check error:', error);
          set({
            biometricSupported: false,
            biometricTypes: [],
          });
        }
      },

      setUser: (user: Staff) => {
        set({ user, isAuthenticated: true });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
      }),
    }
  )
);
