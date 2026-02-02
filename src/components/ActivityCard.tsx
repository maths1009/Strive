import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import dayjs from 'dayjs';
import { formatDistance, formatDuration, formatSpeed } from '@/utils';
import { ACTIVITY_TYPES } from '@/types';
import { MapPin, Calendar, ArrowRight } from 'lucide-react-native';
import { COLORS } from '@/constants';
import type { Activity } from '@/types';

interface Props {
  activity: Activity;
}

export function ActivityCard({ activity }: Props) {
  const activityRef = ACTIVITY_TYPES.find(t => t.type === activity.type);
  
  // Clean label mapping (could be in types/utils)
  const icons: Record<string, string> = { running: 'Course', cycling: 'Vélo', walking: 'Marche', hiking: 'Randonnée' };

  return (
    <TouchableOpacity 
      onPress={() => router.push(`/activity/${activity.id}`)} 
      activeOpacity={0.7}
      className="bg-surface-elevated rounded-2xl p-5 mb-4 shadow-sm border border-secondary-100"
    >
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-full bg-surface items-center justify-center mr-3">
            {/* We could dynamically choose icon here if we import them map-style, using text for now or generic Activity icon */}
            <Text className="font-bold text-primary text-xs">{icons[activity.type]?.[0] || 'A'}</Text>
          </View>
          <View>
            <Text className="text-light font-bold text-base">{activity.title}</Text>
            <Text className="text-secondary text-xs font-medium mt-0.5">{dayjs(activity.startTime).format('D MMM · HH:mm')}</Text>
          </View>
        </View>
        <ArrowRight size={20} color="#C7C7CC" />
      </View>
      
      {/* Metrics Grid */}
      <View className="flex-row justify-between bg-surface rounded-xl p-3">
        <View>
          <Text className="text-secondary text-[10px] font-semibold uppercase tracking-wider mb-1">Distance</Text>
          <Text className="text-light font-bold text-lg">{formatDistance(activity.distance)}</Text>
        </View>
        <View className="items-center">
          <Text className="text-secondary text-[10px] font-semibold uppercase tracking-wider mb-1">Durée</Text>
          <Text className="text-light font-bold text-lg">{formatDuration(activity.duration)}</Text>
        </View>
        <View className="items-end">
          <Text className="text-secondary text-[10px] font-semibold uppercase tracking-wider mb-1">Allure</Text>
          <Text className="text-light font-bold text-lg">{formatSpeed(activity.averageSpeed)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
