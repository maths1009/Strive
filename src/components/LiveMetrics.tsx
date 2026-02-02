import React from 'react';
import { View, Text } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming, useSharedValue } from 'react-native-reanimated';
import { formatDuration } from '@/utils';
import { COLORS } from '@/constants';
import type { RecordingStatus, ActivityType } from '@/types';

interface Props {
  status: RecordingStatus;
  distance: number;
  duration: number;
  speed: number;
  activityType: ActivityType;
}

export function LiveMetrics({ status, distance, duration, speed, activityType }: Props) {
  const isPaceActivity = ['running', 'walking', 'hiking'].includes(activityType);

  return (
    <View className="items-center">
      {/* Main Metric: Duration or Distance */}
      <View className="items-center mb-8">
        <Text className="text-light font-black text-7xl tracking-tighter" style={{ fontVariant: ['tabular-nums'] }}>
          {formatDuration(duration)}
        </Text>
        <Text className="text-secondary font-medium uppercase tracking-widest text-xs mt-[-4]">Durée Totale</Text>
      </View>

      {/* Secondary Metrics Grid */}
      <View className="flex-row w-full justify-around px-2">
        <View className="items-center">
          <Text className="text-light font-extrabold text-3xl">{(distance / 1000).toFixed(2)}</Text>
          <Text className="text-secondary text-[10px] font-bold uppercase tracking-wider mt-1">Kilomètres</Text>
        </View>
        
        <View className="w-px bg-secondary-200 h-10 self-center" />
        
        <View className="items-center">
          <Text className="text-light font-extrabold text-3xl">
            {isPaceActivity ? (speed > 0 ? Math.floor(1000 / speed / 60) + ':' + String(Math.floor((1000 / speed) % 60)).padStart(2, '0') : '--:--') : (speed * 3.6).toFixed(1)}
          </Text>
          <Text className="text-secondary text-[10px] font-bold uppercase tracking-wider mt-1">{isPaceActivity ? 'Allure /km' : 'Km/h'}</Text>
        </View>
      </View>
    </View>
  );
}
