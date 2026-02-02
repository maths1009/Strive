import React from 'react';
import { View, Text } from 'react-native';
import { formatDistance, formatDuration } from '@/utils';
import type { ActivityStats } from '@/types';
import { TrendingUp, Clock, Hash, Activity } from 'lucide-react-native';
import { COLORS } from '@/constants';

interface Props {
  stats: ActivityStats;
}

export function StatsCard({ stats }: Props) {
  return (
    <View className="flex-row gap-3 mb-6">
      <View className="flex-1 bg-surface-elevated rounded-2xl p-4 shadow-sm border border-secondary-100">
        <View className="flex-row items-center mb-2">
          <TrendingUp size={16} color={COLORS.primary} />
          <Text className="text-secondary text-xs font-semibold uppercase tracking-wider ml-2">Distance</Text>
        </View>
        <Text className="text-light text-xl font-bold">{(stats.totalDistance / 1000).toFixed(1)}<Text className="text-sm font-normal text-secondary"> km</Text></Text>
      </View>

      <View className="flex-1 bg-surface-elevated rounded-2xl p-4 shadow-sm border border-secondary-100">
        <View className="flex-row items-center mb-2">
          <Clock size={16} color={COLORS.primary} />
          <Text className="text-secondary text-xs font-semibold uppercase tracking-wider ml-2">Temps</Text>
        </View>
        <Text className="text-light text-xl font-bold">
          {stats.totalDuration < 60 ? (
            <><Text>{stats.totalDuration}</Text><Text className="text-sm font-normal text-secondary">s</Text></>
          ) : (
            <><Text>{Math.floor(stats.totalDuration / 3600)}</Text><Text className="text-sm font-normal text-secondary">h</Text> <Text>{Math.floor((stats.totalDuration % 3600) / 60)}</Text><Text className="text-sm font-normal text-secondary">m</Text></>
          )}
        </Text>
      </View>

    </View>
  );
}
