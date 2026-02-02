import React from 'react';
import { View, Text, ScrollView, RefreshControl, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useActivityStore, useAuthStore } from '@/stores';
import { StatsCard, ActivityCard } from '@/components';
import { Settings, Bell } from 'lucide-react-native';
import { COLORS } from '@/constants';

export default function HomeScreen() {
  const { activities, getGlobalStats } = useActivityStore();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const stats = getGlobalStats();

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-24"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Modern */}
        <View className="px-5 pt-2 pb-6 flex-row justify-between items-center">
          <View>
            <Text className="text-secondary text-sm font-medium mb-1">Bonjour,</Text>
            <Text className="text-light text-3xl font-extrabold tracking-tight">{user?.name || 'Athlète'}</Text>
          </View>
          <View className="flex-row gap-3">
             <TouchableOpacity className="w-10 h-10 rounded-full bg-surface items-center justify-center border border-secondary-100">
                <Bell size={20} color={COLORS.icon} />
             </TouchableOpacity>
             <TouchableOpacity className="w-10 h-10 rounded-full bg-surface items-center justify-center border border-secondary-100">
                {user?.avatarUri ? (
                  <Image source={{ uri: user.avatarUri }} className="w-full h-full rounded-full" />
                ) : (
                  <Settings size={20} color={COLORS.icon} />
                )}
             </TouchableOpacity>
          </View>
        </View>

        {/* Highlight Stats */}
        <View className="px-5">
           <Text className="text-light text-lg font-bold mb-3">Résumé</Text>
           <StatsCard stats={stats} />
        </View>

        {/* Recent Activities */}
        <View className="px-5 mt-2">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-light text-lg font-bold">Activités</Text>
            <Text className="text-primary text-sm font-semibold">Voir tout</Text>
          </View>

          {activities.length === 0 ? (
            <View className="items-center justify-center py-12 bg-surface rounded-2xl border border-secondary-100 border-dashed">
              <Text className="text-secondary font-medium mb-2">Pas encore d'activité</Text>
              <Text className="text-secondary-400 text-xs text-center px-10">
                Votre première course n'attend que vous. Appuyez sur le bouton play ci-dessous.
              </Text>
            </View>
          ) : (
            activities.map((activity) => <ActivityCard key={activity.id} activity={activity} />)
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
