import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import { COLORS } from '@/constants';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <View className="mb-4">
      {label && <Text className="text-secondary font-medium mb-1.5 ml-1">{label}</Text>}
      <TextInput
        className={`bg-surface px-4 py-3.5 rounded-xl text-lg text-light ${error ? 'border border-error' : 'border border-transparent focus:border-primary'} ${className || ''}`}
        placeholderTextColor="#C7C7CC"
        selectionColor={COLORS.primary}
        {...props}
      />
      {error && <Text className="text-error text-sm mt-1 ml-1">{error}</Text>}
    </View>
  );
}
