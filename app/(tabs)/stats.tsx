import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ActivityCharts, ActivityCalendar } from "@/components";
import { COLORS } from "@/constants";

export default function StatsScreen() {
  const [viewMode, setViewMode] = useState<"charts" | "calendar">("charts");

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="px-5 py-4">
        <Text className="text-light text-3xl font-extrabold tracking-tight mb-6">
          Statistiques
        </Text>

        {/* Segmented Control */}
        <View className="flex-row bg-surface rounded-xl p-1 mb-6 border border-secondary-100">
          <TouchableOpacity
            className={`flex-1 py-2 items-center rounded-lg ${viewMode === "charts" ? "bg-primary" : "bg-transparent"}`}
            onPress={() => setViewMode("charts")}
          >
            <Text
              className={`font-semibold ${viewMode === "charts" ? "text-white" : "text-secondary"}`}
            >
              Vue Globale
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-2 items-center rounded-lg ${viewMode === "calendar" ? "bg-primary" : "bg-transparent"}`}
            onPress={() => setViewMode("calendar")}
          >
            <Text
              className={`font-semibold ${viewMode === "calendar" ? "text-white" : "text-secondary"}`}
            >
              Calendrier
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {viewMode === "charts" ? <ActivityCharts /> : <ActivityCalendar />}
      </ScrollView>
    </SafeAreaView>
  );
}
