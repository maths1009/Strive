import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@/stores';
import { Button, Input } from '@/components';

export default function RegisterScreen() {
  const { register } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setError('');
    
    if (!name.trim()) { setError('Le nom est requis'); return; }
    if (password !== confirmPassword) { setError('Les mots de passe ne correspondent pas'); return; }
    
    setLoading(true);
    const result = register(name, email, password);
    setLoading(false);
    
    if (result.success) {
      router.replace('/(tabs)');
    } else {
      setError(result.error || 'Une erreur est survenue');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View className="flex-1 px-6 justify-center py-8">
            <View className="items-center mb-8">
              <Text className="text-primary text-3xl font-bold">Créer un compte</Text>
              <Text className="text-secondary text-base mt-2">Rejoignez Strive</Text>
            </View>

            {error ? (
              <View className="bg-red-500/20 border border-red-500 rounded-xl p-3 mb-4">
                <Text className="text-red-500 text-center">{error}</Text>
              </View>
            ) : null}

            <View className="mb-6">
              <Input label="Nom" placeholder="Votre nom" value={name} onChangeText={setName} autoCapitalize="words" />
              <Input label="Email" placeholder="votre@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
              <Input label="Mot de passe" placeholder="••••••••" value={password} onChangeText={setPassword} secureTextEntry />
              <Input label="Confirmer" placeholder="••••••••" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
            </View>

            <Button title="S'inscrire" onPress={handleRegister} loading={loading} fullWidth size="lg" />

            <View className="flex-row justify-center mt-6">
              <Text className="text-secondary">Déjà un compte ? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-primary font-semibold">Se connecter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
