import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ACTIVITY_TYPES, type ActivityType } from '@/types';
import { COLORS } from '@/constants';
import { Activity, Zap, Footprints, Mountain } from 'lucide-react-native';

interface Props {
  selected: ActivityType;
  onSelect: (type: ActivityType) => void;
  disabled?: boolean;
}

export function ActivityTypeSelector({ selected, onSelect, disabled }: Props) {
  // Map icons manually to vector icons
  const getIcon = (type: ActivityType, color: string) => {
    const size = 20;
    switch(type) {
      case 'running': return <Zap size={size} color={color} fill={color === '#FFFFFF' ? color : 'none'} />; // Zap for running/energy
      case 'cycling': return <Activity size={size} color={color} />;
      case 'walking': return <Footprints size={size} color={color} />;
      case 'hiking': return <Mountain size={size} color={color} />;
      default: return <Activity size={size} color={color} />;
    }
  };

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="px-0 py-2">
      {ACTIVITY_TYPES.map((type) => {
        const isSelected = selected === type.type;
        return (
          <TouchableOpacity
            key={type.type}
            onPress={() => onSelect(type.type)}
            disabled={disabled}
            className={`mr-3 px-5 py-3 rounded-full flex-row items-center transition-all ${disabled ? 'opacity-50' : ''}`}
            style={{
              backgroundColor: isSelected ? COLORS.primary : '#F2F2F7',
              // No border, just clean pill
            }}
            activeOpacity={0.7}
          >
            {getIcon(type.type, isSelected ? '#FFFFFF' : '#8E8E93')}
            <Text className={`font-bold ml-2 ${isSelected ? 'text-white' : 'text-secondary-500'}`}>{type.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
