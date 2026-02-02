import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, MapPin } from "lucide-react-native";
import { COLORS } from "@/constants";

const SUGGESTED_CLUBS = [
  { id: 1, name: "Strive Paris Runners", members: 1240 },
  { id: 2, name: "Cyclisme île-de-france", members: 856 },
  { id: 3, name: "Trail Montmartre", members: 432 },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="px-5 py-4">
        <Text className="text-light text-3xl font-extrabold tracking-tight mb-6">
          Explorer
        </Text>

        {/* Search Bar Placeholder */}
        <View className="flex-row items-center bg-surface rounded-xl px-4 py-3 mb-6 border border-secondary-100">
          <Search size={20} color={COLORS.secondary} />
          <Text className="text-secondary ml-3">Rechercher des athlètes...</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Section: Clubs */}
          <Text className="text-light text-lg font-bold mb-3">
            Clubs recommandés
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-8"
          >
            {SUGGESTED_CLUBS.map((club) => (
              <TouchableOpacity
                key={club.id}
                className="bg-surface rounded-2xl p-4 mr-3 w-40 border border-secondary-100"
              >
                <View className="w-10 h-10 bg-primary/10 rounded-full items-center justify-center mb-3">
                  <MapPin size={20} color={COLORS.primary} />
                </View>
                <Text className="text-light font-bold mb-1">{club.name}</Text>
                <Text className="text-secondary text-xs">
                  {club.members} membres
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Section: Challenges */}
          <Text className="text-light text-lg font-bold mb-3">Challenges</Text>
          <View className="bg-surface rounded-2xl p-5 border border-secondary-100 mb-4">
            <Text className="text-primary font-bold text-xs uppercase mb-1">
              Janvier
            </Text>
            <Text className="text-light text-xl font-bold mb-2">
              Le 10k du nouvel an
            </Text>
            <Text className="text-secondary text-sm mb-4">
              Courez 10km en une seule activité pour débloquer le badge exclusif.
            </Text>
            <TouchableOpacity className="bg-primary py-3 rounded-xl items-center">
              <Text className="text-white font-bold">Rejoindre</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
