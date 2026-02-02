import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useActivityStore } from '@/stores';
import { Button, Card, LiveMetrics, ActivityTypeSelector, ActivityMap, DevLocationControls } from '@/components';

import { requestAllLocationPermissions, checkAllLocationPermissions, showPermissionDeniedAlert } from '@/utils';
import { MapPin, Navigation, Info } from 'lucide-react-native';
import { COLORS } from '@/constants';

export default function RecordScreen() {
  const {
    status, activityType, gpsPoints,
    currentDistance, currentDuration, currentSpeed,
    setActivityType, startRecording, pauseRecording, resumeRecording, stopRecording, cancelRecording,
  } = useActivityStore();

  const [permissionsReady, setPermissionsReady] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    checkAllLocationPermissions().then(({ foreground }) => {
      setPermissionsReady(foreground === 'granted');
      setChecking(false);
    });
  }, []);

  const handleRequestPermissions = async () => {
    const { foreground } = await requestAllLocationPermissions();
    if (foreground === 'granted') {
      setPermissionsReady(true);
    } else {
      showPermissionDeniedAlert();
    }
  };

  const handleStart = async () => {
    if (!permissionsReady) { await handleRequestPermissions(); return; }
    const success = await startRecording();
    if (!success) Alert.alert('Erreur', 'Impossible de démarrer le GPS.');
  };

  const handleStop = () => {
    // Elegant standard alert
    Alert.alert('Terminer l\'activité', 'Voulez-vous sauvegarder cette session ?', [
      { text: 'Reprendre', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: cancelRecording },
      { text: 'Sauvegarder', onPress: () => {
        const activity = stopRecording();
        if (activity) router.push(`/activity/${activity.id}`);
      }},
    ]);
  };

  if (!permissionsReady && !checking) {
    return (
      <SafeAreaView className="flex-1 bg-background justify-center items-center px-6">
        <View className="w-20 h-20 bg-surface-elevated rounded-full items-center justify-center mb-6 shadow-sm">
          <MapPin size={40} color={COLORS.primary} />
        </View>
        <Text className="text-light text-2xl font-bold text-center mb-2">Localisation requise</Text>
        <Text className="text-secondary text-center mb-8 px-4 leading-6">
          Pour suivre vos parcours et calculer votre vitesse, Strive a besoin d'accéder à votre position GPS.
        </Text>
        <Button title="Autoriser l'accès" onPress={handleRequestPermissions} size="lg" fullWidth />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background px-4" edges={['top']}>
      {/* Header Minimal */}
      <View className="py-4 items-center">
        <Text className="text-secondary font-medium tracking-wide text-xs uppercase">
          {status === 'idle' ? 'Prêt à partir' : status === 'recording' ? 'Enregistrement' : 'En Pause'}
        </Text>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="pb-8" showsVerticalScrollIndicator={false}>
        {status === 'idle' && (
          <View className="mb-6">
            <ActivityTypeSelector selected={activityType} onSelect={setActivityType} disabled={status !== 'idle'} />
          </View>
        )}

        {status !== 'idle' && (
          <View className="rounded-3xl overflow-hidden mb-6 shadow-sm border border-secondary-100" style={{ height: 280 }}>
            <ActivityMap gpsPoints={gpsPoints} showUserLocation height={280} strokeWidth={4} />
            <DevLocationControls />
          </View>
        )}


        <View className="mb-8">
          <LiveMetrics status={status} distance={currentDistance} duration={currentDuration} speed={currentSpeed} activityType={activityType} />
        </View>

        {/* Controls */}
        <View className="mt-auto">
          {status === 'idle' ? (
            <Button title="DÉMARRER" onPress={handleStart} size="lg" fullWidth className="h-20 rounded-2xl shadow-md shadow-primary/30" />
          ) : (
            <View className="flex-row gap-4">
              {status === 'recording' ? (
                <>
                  <Button title="PAUSE" onPress={pauseRecording} variant="secondary" size="lg" className="flex-1 h-20 rounded-2xl" />
                  <TouchableOpacity 
                    onPress={handleStop} 
                    className="w-20 h-20 bg-surface-elevated rounded-2xl items-center justify-center border-2 border-error/10"
                    activeOpacity={0.7}
                  >
                    <View className="w-6 h-6 bg-error rounded-sm" />
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Button title="REPRENDRE" onPress={resumeRecording} size="lg" className="flex-1 h-20 rounded-2xl" />
                  <Button title="FINIR" onPress={handleStop} variant="danger" size="lg" className="flex-1 h-20 rounded-2xl" />
                </>
              )}
            </View>
          )}
        </View>

        {status === 'idle' && (
          <View className="flex-row items-center justify-center mt-6 gap-2 opacity-60">
            <Info size={14} color={COLORS.secondary} />
            <Text className="text-secondary text-xs">Le GPS fonctionne mieux à ciel ouvert.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
