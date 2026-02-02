/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#D64933",
          50: "#F9E0DC",
          100: "#F5CCC5",
          500: "#D64933",
          600: "#B53A28",
        },
        secondary: {
          DEFAULT: "#8E8E93",
          100: "#F2F2F7",
          200: "#E5E5EA",
          800: "#C7C7CC",
          900: "#8E8E93",
        },
        // Semantic colors for clean UI
        background: "#FFFFFF",
        surface: "#F2F2F7",
        "surface-elevated": "#FFFFFF",
        
        // Text colors
        light: "#000000",
        dark: "#FFFFFF",
        
        // Status
        success: "#34C759",
        warning: "#FF9500",
        error: "#FF3B30",
      },
      fontFamily: {
        sans: ["System"],
      },
    },
  },
  plugins: [],
};
