export const COLORS = {
  // Base
  primary: "#D64933",
  secondary: "#8E8E93",

  // Backgrounds - Mode Light Minimaliste
  background: "#FFFFFF",
  surface: "#F2F2F7",
  surfaceElevated: "#FFFFFF",

  // Text
  text: "#000000",
  textSecondary: "#6C6C70",
  textInverse: "#FFFFFF",

  // Status
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",

  // UI Elements
  border: "#E5E5EA",
  icon: "#1C1C1E",
} as const;

export type ColorKey = keyof typeof COLORS;
