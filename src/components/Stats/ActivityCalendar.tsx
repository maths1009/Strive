import React, { useState, useMemo } from "react";
import { View, Text, FlatList } from "react-native";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { useActivityStore } from "@/stores";
import { ActivityCard } from "../ActivityCard";
import { COLORS } from "@/constants";
import dayjs from "dayjs";

// Configure French locale
LocaleConfig.locales["fr"] = {
  monthNames: [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ],
  monthNamesShort: [
    "Janv.",
    "Févr.",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juil.",
    "Août",
    "Sept.",
    "Oct.",
    "Nov.",
    "Déc.",
  ],
  dayNames: [
    "Dimanche",
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
  ],
  dayNamesShort: ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."],
  today: "Aujourd'hui",
};
LocaleConfig.defaultLocale = "fr";

export function ActivityCalendar() {
  const { activities, getActivitiesByDate } = useActivityStore();
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD"),
  );

  const markedDates = useMemo(() => {
    const marks: any = {};
    activities.forEach((a) => {
      const date = dayjs(a.startTime).format("YYYY-MM-DD");
      if (!marks[date]) {
        marks[date] = { marked: true, dotColor: COLORS.primary };
      }
    });

    // Highlight selected date
    marks[selectedDate] = {
      ...(marks[selectedDate] || {}),
      selected: true,
      selectedColor: COLORS.primary,
    };

    return marks;
  }, [activities, selectedDate]);

  const selectedActivities = getActivitiesByDate(selectedDate);

  return (
    <View>
      <View className="bg-surface rounded-2xl overflow-hidden mb-6 shadow-sm border border-secondary-100">
        <Calendar
          current={selectedDate}
          onDayPress={(day: { dateString: string }) =>
            setSelectedDate(day.dateString)
          }
          markedDates={markedDates}
          theme={{
            backgroundColor: "#ffffff",
            calendarBackground: "#ffffff",
            textSectionTitleColor: COLORS.secondary,
            selectedDayBackgroundColor: COLORS.primary,
            selectedDayTextColor: "#ffffff",
            todayTextColor: COLORS.primary,
            dayTextColor: "#2d4150",
            textDisabledColor: "#d9e1e8",
            dotColor: COLORS.primary,
            selectedDotColor: "#ffffff",
            arrowColor: COLORS.primary,
            monthTextColor: COLORS.secondary,
            textMonthFontWeight: "bold",
            textDayHeaderFontWeight: "600",

            textDayFontSize: 14,
            textMonthFontSize: 16,
            textDayHeaderFontSize: 12,
          }}
        />
      </View>

      <Text className="text-light text-lg font-bold mb-3 px-1">
        Activités du {dayjs(selectedDate).format("DD MMMM YYYY")}
      </Text>

      {selectedActivities.length > 0 ? (
        selectedActivities.map((activity) => (
          <ActivityCard key={activity.id} activity={activity} />
        ))
      ) : (
        <View className="items-center py-8 bg-surface rounded-2xl border border-secondary-100 border-dashed">
          <Text className="text-secondary text-sm">
            Aucune activité ce jour-là
          </Text>
        </View>
      )}
    </View>
  );
}
