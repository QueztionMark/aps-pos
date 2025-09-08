# APS POS Mobile

A comprehensive restaurant/cafe management system built with Expo and React Native, featuring a mobile-first approach for managing orders, inventory, staff, and sales reporting.

## 🚀 Features

### Core POS Features
- **Touch-Optimized Cashier Interface** - Gesture-based menu navigation with haptic feedback
- **Real-time Order Management** - Live order tracking with status updates
- **Multiple Order Types** - Dine-in, takeaway, and delivery support
- **Table Management** - Visual floor plan for dine-in orders
- **Receipt Generation** - Digital receipts with QR codes and native sharing

### Mobile-First Design
- **NativeWind Styling** - Tailwind CSS for React Native with dark/light mode
- **shadcn/ui Components** - Consistent design system adapted for mobile
- **Biometric Authentication** - Face ID, Touch ID, fingerprint support
- **Offline Support** - Cached data for uninterrupted service
- **Haptic Feedback** - Touch feedback for better user experience

### Business Management
- **Sales Analytics** - Real-time charts and reporting
- **Menu Management** - Easy item and category management
- **Staff Management** - Role-based access control
- **Inventory Tracking** - Stock monitoring with low-stock alerts

## 🏗️ Technical Architecture

### Frontend Stack
- **Expo SDK 51+** - Cross-platform mobile development
- **React Native 0.74** - Mobile application framework
- **TypeScript** - Type-safe development
- **NativeWind** - Tailwind CSS for React Native
- **Expo Router** - File-based navigation
- **Zustand** - State management
- **React Query** - Server state management

### Backend Integration
- **Supabase** - PostgreSQL database with real-time subscriptions
- **REST API** - RESTful API endpoints
- **Real-time Updates** - Live order status updates
- **Authentication** - Secure user management with biometric support

### Key Dependencies
```json
{
  "expo": "~51.0.0",
  "react-native": "0.74.0",
  "nativewind": "^2.0.11",
  "@supabase/supabase-js": "^2.39.0",
  "@tanstack/react-query": "^5.0.0",
  "zustand": "^4.5.0",
  "expo-local-authentication": "~14.0.0",
  "expo-print": "~12.0.0",
  "expo-camera": "~15.0.0"
}
```

## 📁 Project Structure

```
app/
├── (auth)/                 # Authentication screens
│   ├── login.tsx          # Login with biometric support
│   ├── register.tsx       # Staff registration
│   └── forgot-password.tsx # Password recovery
├── (tabs)/                # Main application tabs
│   ├── index.tsx          # Dashboard home
│   ├── orders.tsx         # Order management
│   ├── pos.tsx            # POS launcher
│   ├── menu.tsx           # Menu management
│   └── reports.tsx        # Analytics & reports
├── pos/                   # POS system screens
│   ├── cashier.tsx        # Main cashier interface
│   ├── cart.tsx           # Shopping cart
│   ├── payment.tsx        # Payment processing
│   └── receipt.tsx        # Receipt generation
├── settings/              # Settings screens
│   ├── profile.tsx        # User profile & preferences
│   └── printer.tsx        # Printer configuration
└── _layout.tsx            # Root navigation layout

components/ui/             # Reusable UI components
├── button.tsx            # Button component
├── card.tsx              # Card component
└── input.tsx             # Input component

store/                    # State management
├── pos-store.ts          # POS state (cart, orders, settings)
└── auth-store.ts         # Authentication state

types/                    # TypeScript definitions
└── index.ts              # All type definitions

lib/                      # Utility functions
└── utils.ts              # Helper functions and formatting
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Expo CLI installed globally: `npm install -g @expo/cli`
- iOS Simulator (for iOS development) or Android emulator/device
- Expo Go app on physical device (for development)

### Installation

1. **Clone and Navigate**
   ```bash
   cd C:\CODE\APS_POS\expo-pos\aps-pos
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Install Additional Dependencies** (if needed)
   ```bash
   npx expo install expo-local-authentication expo-camera expo-print expo-sharing
   npm install @supabase/supabase-js @tanstack/react-query zustand nativewind tailwindcss
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```

5. **Run on Device/Simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

### Environment Configuration

1. **Create environment file** (`.env.local`):
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. **Configure app.json** for your specific needs:
   ```json
   {
     "expo": {
       "name": "Your Restaurant POS",
       "slug": "your-pos-app",
       "scheme": "yourpos"
     }
   }
   ```

## 🚀 Building for Production

### EAS Build Setup

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure EAS**
   ```bash
   eas build:configure
   ```

4. **Build for Android**
   ```bash
   eas build --platform android
   ```

5. **Build for iOS**
   ```bash
   eas build --platform ios
   ```

## 🎯 Key Features Implementation

### Biometric Authentication
```typescript
// Authentication with Face ID/Touch ID
const result = await LocalAuthentication.authenticateAsync({
  promptMessage: 'Authenticate to access POS',
  fallbackLabel: 'Use Password',
});
```

### Haptic Feedback
```typescript
// Touch feedback for interactions
import * as Haptics from 'expo-haptics';
Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
```

### Real-time Updates
```typescript
// Supabase real-time subscriptions
const subscription = supabase
  .channel("orders")
  .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, 
     (payload) => handleOrderUpdate(payload))
  .subscribe();
```

### Native Components with NativeWind
```typescript
// Styled components with Tailwind classes
<TouchableOpacity className="bg-primary rounded-lg p-4 active:opacity-70">
  <Text className="text-primary-foreground font-medium">Add to Cart</Text>
</TouchableOpacity>
```

## 🔒 Security Features

- **Biometric Authentication** - Face ID, Touch ID, fingerprint
- **Secure Storage** - Encrypted local storage for sensitive data
- **Auto-logout** - Configurable session timeouts
- **Role-based Access** - Different permissions for staff roles

## 📱 Device Support

- **Primary Target** - Tablets (iPad, Android tablets)
- **Secondary** - Large phones (iPhone Pro Max, Android phablets)
- **Platform Support** - iOS 13+, Android 8+
- **Hardware Integration** - Bluetooth printers, barcode scanners

## 🛠️ Development Scripts

```bash
# Development
npm start          # Start Expo development server
npm run android    # Run on Android
npm run ios        # Run on iOS

# Building
npm run build:android  # Build Android APK/AAB
npm run build:ios      # Build iOS app

# Deployment
npm run submit:android # Submit to Google Play
npm run submit:ios     # Submit to App Store
```

## 🚦 Current Status

✅ **Completed Features:**
- Authentication system with biometric support
- Main POS interface with cart functionality
- Order management and status tracking
- Menu management with categories
- Basic reporting and analytics
- Receipt generation and sharing
- Settings and user preferences

🔄 **In Progress:**
- Supabase backend integration
- Real-time order synchronization
- Advanced analytics with charts
- Printer integration
- Inventory management

📋 **Planned Features:**
- Customer management
- Staff scheduling
- Advanced reporting
- Multi-location support
- Customer loyalty program

## 📞 Support

For technical support or questions about the APS POS Mobile system, please contact the development team or refer to the project documentation.

---

**APS POS Mobile** - A modern, mobile-first restaurant management solution built with React Native and Expo.
