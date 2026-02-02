export type ActivityType = "running" | "cycling" | "walking" | "hiking";

export interface ActivityTypeOption {
  type: ActivityType;
  label: string;
  icon: string;
  color: string;
}

export const ACTIVITY_TYPES: ActivityTypeOption[] = [
  { type: "running", label: "Course", icon: "🏃", color: "#D64933" },
  { type: "cycling", label: "Vélo", icon: "🚴", color: "#92DCE5" },
  { type: "walking", label: "Marche", icon: "🚶", color: "#7C7C7C" },
  { type: "hiking", label: "Randonnée", icon: "🥾", color: "#4CAF50" },
];
