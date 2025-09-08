import React from 'react';
import { Text, Pressable, PressableProps, StyleSheet } from 'react-native';

interface ButtonProps extends PressableProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'xl';
  children: React.ReactNode;
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  default: {
    backgroundColor: '#3b82f6',
  },
  destructive: {
    backgroundColor: '#ef4444',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  secondary: {
    backgroundColor: '#f3f4f6',
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  small: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  large: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  xl: {
    paddingHorizontal: 32,
    paddingVertical: 16,
  },
  disabled: {
    backgroundColor: '#d1d5db',
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
  textDefault: {
    color: '#ffffff',
  },
  textDestructive: {
    color: '#ffffff',
  },
  textOutline: {
    color: '#374151',
  },
  textSecondary: {
    color: '#374151',
  },
  textGhost: {
    color: '#374151',
  },
  textDisabled: {
    color: '#9ca3af',
  },
});

export function Button({
  variant = 'default',
  size = 'default',
  children,
  style,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      style={[
        styles.base,
        variant === 'default' && !disabled && styles.default,
        variant === 'destructive' && !disabled && styles.destructive,
        variant === 'outline' && styles.outline,
        variant === 'secondary' && !disabled && styles.secondary,
        variant === 'ghost' && styles.ghost,
        size === 'sm' && styles.small,
        size === 'lg' && styles.large,
        size === 'xl' && styles.xl,
        disabled && styles.disabled,
        style,
      ]}
      disabled={disabled}
      {...props}
    >
      <Text
        style={[
          styles.text,
          variant === 'default' && !disabled && styles.textDefault,
          variant === 'destructive' && !disabled && styles.textDestructive,
          variant === 'outline' && styles.textOutline,
          variant === 'secondary' && !disabled && styles.textSecondary,
          variant === 'ghost' && styles.textGhost,
          disabled && styles.textDisabled,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}
