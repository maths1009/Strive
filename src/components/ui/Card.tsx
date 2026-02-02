import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'outlined';
}

export function Card({ children, style, className, variant = 'default', ...props }: CardProps) {
  const variants = {
    default: 'bg-surface border-transparent',
    elevated: 'bg-surface-elevated border-transparent shadow-sm',
    outlined: 'bg-transparent border border-secondary-200',
  };

  return (
    <View
      className={`p-4 rounded-2xl ${variants[variant]} ${className || ''}`}
      style={[
        variant === 'elevated' && {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 2,
        },
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
