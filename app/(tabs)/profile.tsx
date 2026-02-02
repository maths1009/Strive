import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAuthStore } from '@/stores';
import { Button, Card, Input } from '@/components';
import { openAppSettings } from '@/utils';
import { APP, COLORS } from '@/constants';
import { User, Mail, MapPin, ChevronRight, LogOut, Info } from 'lucide-react-native';

export default function ProfileScreen() {
  const { user, logout, updateProfile } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');
  const [error, setError] = useState('');

  const handleLogout = () => {
    Alert.alert('Déconnexion', 'Êtes-vous sûr ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', style: 'destructive', onPress: () => { logout(); router.replace('/(auth)/login'); }},
    ]);
  };

  const handleSave = () => {
    const result = updateProfile({ name: editName, email: editEmail });
    if (result.success) setIsEditing(false);
    else setError(result.error || 'Erreur');
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" contentContainerClassName="pb-8" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4 pb-8 items-center">
          <View className="w-28 h-28 rounded-full bg-surface-elevated items-center justify-center mb-4 shadow-sm border border-secondary-100">
            {user?.avatarUri ? (
              <Image source={{ uri: user.avatarUri }} className="w-full h-full rounded-full" />
            ) : (
              <User size={48} color={COLORS.secondary} strokeWidth={1} />
            )}
            <TouchableOpacity className="absolute bottom-0 right-0 bg-primary w-8 h-8 rounded-full items-center justify-center border-2 border-white">
               <View className="w-3 h-3 bg-white rounded-sm" /> 
               {/* Simple mock for edit icon */}
            </TouchableOpacity>
          </View>
          <Text className="text-light text-2xl font-bold">{user?.name}</Text>
          <Text className="text-secondary font-medium">{user?.email}</Text>
        </View>

        <View className="px-4 mb-6">
          <Card variant="elevated" className="p-0 overflow-hidden">
            <View className="flex-row justify-between items-center p-4 border-b border-secondary-100 bg-surface/50">
              <Text className="text-light font-bold text-lg">Mes informations</Text>
              {!isEditing && (
                <TouchableOpacity onPress={() => setIsEditing(true)}>
                  <Text className="text-primary font-semibold">Modifier</Text>
                </TouchableOpacity>
              )}
            </View>

            <View className="p-4">
              {isEditing ? (
                <>
                  {error ? <Text className="text-error mb-2">{error}</Text> : null}
                  <Input label="Nom" value={editName} onChangeText={setEditName} />
                  <Input label="Email" value={editEmail} onChangeText={setEditEmail} keyboardType="email-address" />
                  <View className="flex-row gap-3 mt-2">
                    <Button title="Annuler" onPress={() => setIsEditing(false)} variant="ghost" className="flex-1" />
                    <Button title="Enregistrer" onPress={handleSave} className="flex-1" />
                  </View>
                </>
              ) : (
                <>
                  <ProfileRow icon={<User size={20} color={COLORS.secondary} />} label="Nom" value={user?.name || '-'} />
                  <ProfileRow icon={<Mail size={20} color={COLORS.secondary} />} label="Email" value={user?.email || '-'} isLast />
                </>
              )}
            </View>
          </Card>
        </View>

        <View className="px-4 mb-6">
          <Text className="text-secondary font-semibold uppercase tracking-wider text-xs mb-3 ml-1">Préférences</Text>
          <Card variant="elevated" className="p-0 overflow-hidden">
            <TouchableOpacity onPress={openAppSettings} className="flex-row items-center justify-between p-4 bg-white active:bg-surface">
              <View className="flex-row items-center gap-3">
                <View className="w-8 h-8 rounded-lg bg-primary/10 items-center justify-center">
                   <MapPin size={18} color={COLORS.primary} />
                </View>
                <Text className="text-light font-medium text-base">Localisation</Text>
              </View>
              <ChevronRight size={20} color={COLORS.secondary} />
            </TouchableOpacity>
          </Card>
        </View>

        <View className="px-4 mb-8">
           <Text className="text-secondary font-semibold uppercase tracking-wider text-xs mb-3 ml-1">À propos</Text>
           <View className="items-center mb-6">
             <Text className="text-primary font-bold text-lg tracking-tight">{APP.NAME}</Text>
             <Text className="text-secondary-400 text-xs">v{APP.VERSION}</Text>
           </View>
           
           <TouchableOpacity onPress={handleLogout} className="flex-row items-center justify-center py-4 rounded-xl bg-error/5 border border-error/10">
              <LogOut size={20} color={COLORS.error} className="mr-2" />
              <Text className="text-error font-semibold">Se déconnecter</Text>
           </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileRow({ icon, label, value, isLast }: { icon: React.ReactNode; label: string; value: string; isLast?: boolean }) {
  return (
    <View className={`flex-row items-center justify-between py-3 ${!isLast ? 'border-b border-secondary-100' : ''}`}>
      <View className="flex-row items-center gap-3">
        {icon}
        <Text className="text-secondary font-medium">{label}</Text>
      </View>
      <Text className="text-light font-semibold">{value}</Text>
    </View>
  );
}
