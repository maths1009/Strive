import React, { useMemo } from "react";
import { View, Text, Dimensions } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { useActivityStore } from "@/stores";
import { COLORS } from "@/constants";
import dayjs from "dayjs";
import "dayjs/locale/fr";

dayjs.locale("fr");

export function ActivityCharts() {
  const { activities } = useActivityStore();

  const barData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
      const d = dayjs().subtract(6 - i, "day");
      return {
        date: d.format("YYYY-MM-DD"),
        label: d.format("dd"), // Lu, Ma, Me...
        value: 0,
      };
    });

    activities.forEach((activity) => {
      const dateStr = dayjs(activity.startTime).format("YYYY-MM-DD");
      const dayStat = last7Days.find((d) => d.date === dateStr);
      if (dayStat) {
        dayStat.value += activity.distance / 1000; // Convert to km
      }
    });

    return last7Days.map((d) => ({
      value: d.value,
      label: d.label,
      frontColor: COLORS.primary,
      topLabelComponent: () => (
        <Text style={{ color: COLORS.secondary, fontSize: 10, marginBottom: 4 }}>
          {d.value > 0 ? d.value.toFixed(1) : ""}
        </Text>
      ),
    }));
  }, [activities]);

  const maxVal = Math.max(...barData.map((d) => d.value), 1);

  return (
    <View className="bg-surface rounded-2xl p-4 mb-4 shadow-sm border border-secondary-100">
      <Text className="text-light text-lg font-bold mb-6">Activité Semaine (km)</Text>
      <View style={{ overflow: "hidden" }}>
        <BarChart
          data={barData}
          width={Dimensions.get("window").width - 80}
          height={200}
          barWidth={20}
          noOfSections={4}
          barBorderRadius={4}
          yAxisThickness={0}
          xAxisThickness={0}
          yAxisTextStyle={{ color: COLORS.secondary, fontSize: 10 }}
          xAxisLabelTextStyle={{ color: COLORS.secondary, fontSize: 10 }}
          hideRules
          maxValue={maxVal * 1.2} // Add some headroom
          isAnimated
        />
      </View>
    </View>
  );
}
