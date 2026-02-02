import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useActivityStore } from "@/stores";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react-native";
import { COLORS } from "@/constants";

export function DevLocationControls() {
  if (!__DEV__) return null;

  const { simulateMovement } = useActivityStore();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>DEV CONTROLS</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => simulateMovement("north")}
        >
          <ArrowUp size={20} color="white" />
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => simulateMovement("west")}
        >
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <View style={styles.spacer} />
        <TouchableOpacity
          style={styles.btn}
          onPress={() => simulateMovement("east")}
        >
          <ArrowRight size={20} color="white" />
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => simulateMovement("south")}
        >
          <ArrowDown size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 16,
    top: 80, // Positioned over the map
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 12,
    alignItems: "center",
    zIndex: 100,
  },
  label: {
    color: "white",
    fontSize: 8,
    marginBottom: 4,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  btn: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    margin: 2,
  },
  spacer: {
    width: 36,
    height: 36,
  },
});
