import React from 'react';
import { View, Text, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import { useActivityStore } from '@/stores';
import { ActivityMap, Card, Button } from '@/components';
import { formatDistance, formatDuration, formatSpeed, formatPace } from '@/utils';
import { ACTIVITY_TYPES } from '@/types';
import { ChevronLeft, Trash2, Calendar, MapPin, Activity, Zap } from 'lucide-react-native';
import { COLORS } from '@/constants';

dayjs.locale('fr');

export default function ActivityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { activities, deleteActivity } = useActivityStore();
  
  const activity = id ? activities.find(a => a.id === id) : null;
  
  if (!activity) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-secondary text-lg">Activité non trouvée</Text>
        <Button title="Retour" onPress={() => router.back()} variant="ghost" className="mt-4" />
      </SafeAreaView>
    );
  }

  const activityType = ACTIVITY_TYPES.find(t => t.type === activity.type);
  const isPaceActivity = ['running', 'walking', 'hiking'].includes(activity.type);

  const handleDelete = () => {
    Alert.alert('Supprimer ?', 'Cette action est irréversible.', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => { deleteActivity(activity.id); router.back(); }},
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {/* Navbar */}
      <View className="flex-row items-center justify-between px-4 py-3">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 rounded-full bg-surface items-center justify-center border border-secondary-100">
          <ChevronLeft size={24} color={COLORS.icon} />
        </TouchableOpacity>
        <Text className="font-bold text-base uppercase tracking-wider text-secondary">{activityType?.label || 'Activité'}</Text>
        <TouchableOpacity onPress={handleDelete} className="w-10 h-10 rounded-full bg-surface items-center justify-center border border-secondary-100">
          <Trash2 size={20} color={COLORS.error} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="pb-8" showsVerticalScrollIndicator={false}>
        {/* Title Header */}
        <View className="px-5 mb-6 mt-2">
          <View className="flex-row items-baseline justify-between mb-1">
             <Text className="text-light text-3xl font-extrabold tracking-tight">{activity.title}</Text>
             <Text className="text-primary font-bold text-xl">{formatDistance(activity.distance)}</Text>
          </View>
          <View className="flex-row items-center gap-2">
             <Calendar size={14} color={COLORS.secondary} />
             <Text className="text-secondary font-medium">{dayjs(activity.startTime).format('dddd D MMMM YYYY à HH:mm')}</Text>
          </View>
        </View>

        {/* Map Container */}
        <View className="mx-4 mb-6 rounded-3xl overflow-hidden shadow-sm border border-secondary-100" style={{ height: 300 }}>
          <ActivityMap gpsPoints={activity.gpsPoints} height={300} strokeWidth={4} interactive={false} />
        </View>

        {/* Primary Stats Grid */}
        <View className="px-4 mb-6 flex-row gap-3">
           <View className="flex-1 bg-surface-elevated p-4 rounded-2xl border border-secondary-100 items-center justify-center">
              <Text className="text-secondary text-[10px] font-bold uppercase tracking-wider mb-1">Temps</Text>
              <Text className="text-light font-extrabold text-2xl">{formatDuration(activity.duration)}</Text>
           </View>
           <View className="flex-1 bg-surface-elevated p-4 rounded-2xl border border-secondary-100 items-center justify-center">
              <Text className="text-secondary text-[10px] font-bold uppercase tracking-wider mb-1">{isPaceActivity ? 'Allure' : 'Vitesse'}</Text>
              <Text className="text-light font-extrabold text-2xl">{isPaceActivity ? formatPace(activity.averageSpeed) : formatSpeed(activity.averageSpeed)}</Text>
           </View>
        </View>

        {/* Detailed List */}
        <View className="px-4">
          <Text className="text-secondary font-semibold uppercase tracking-wider text-xs mb-3 ml-1">Détails</Text>
          <View className="bg-surface-elevated rounded-2xl border border-secondary-100 overflow-hidden">
             <DetailItem label="Vitesse maximum" value={formatSpeed(activity.maxSpeed)} icon={<Zap size={16} color={COLORS.primary} />} />
             <DetailItem label="Début" value={dayjs(activity.startTime).format('HH:mm')} icon={<Activity size={16} color={COLORS.primary} />} />
             <DetailItem label="Fin" value={dayjs(activity.endTime).format('HH:mm')} icon={<Activity size={16} color={COLORS.primary} />} last />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailItem({ label, value, icon, last }: { label: string; value: string; icon?: React.ReactNode; last?: boolean }) {
  return (
    <View className={`flex-row justify-between items-center p-4 ${!last ? 'border-b border-secondary-100' : ''}`}>
      <View className="flex-row items-center gap-3">
        {icon && <View className="w-8 h-8 rounded-full bg-primary/5 items-center justify-center">{icon}</View>}
        <Text className="text-secondary font-medium">{label}</Text>
      </View>
      <Text className="text-light font-bold text-base">{value}</Text>
    </View>
  );
}
