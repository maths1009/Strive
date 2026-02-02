import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({ 
  title, 
  variant = 'primary', 
  size = 'md', 
  loading = false, 
  fullWidth = false,
  className,
  disabled,
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary',
    secondary: 'bg-secondary-100', // Lighter gray for secondary
    outline: 'bg-transparent border border-secondary-200',
    ghost: 'bg-transparent',
    danger: 'bg-error/10', // Subtle danger background
  };

  const textColors = {
    primary: 'text-white',
    secondary: 'text-light', // Will be black
    outline: 'text-light',
    ghost: 'text-secondary',
    danger: 'text-error',
  };

  const sizes = {
    sm: 'px-3 py-1.5',
    md: 'px-5 py-3',
    lg: 'px-6 py-4',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const baseStyles = "rounded-full items-center justify-center flex-row";
  const opacity = disabled || loading ? 'opacity-50' : 'opacity-100';
  const width = fullWidth ? 'w-full' : 'self-start';

  return (
    <TouchableOpacity
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${opacity} ${width} ${className || ''}`}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : '#D64933'} className="mr-2" />
      ) : null}
      <Text className={`${textColors[variant]} ${textSizes[size]} font-semibold tracking-wide`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
