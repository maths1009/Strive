import * as Location from "expo-location";
import { Alert, Linking, Platform } from "react-native";

export type LocationPermissionStatus = "granted" | "denied" | "undetermined";

/** Request all location permissions (foreground + background) */
export async function requestAllLocationPermissions(): Promise<{
  foreground: LocationPermissionStatus;
  background: LocationPermissionStatus;
}> {
  const { status: foreground } =
    await Location.requestForegroundPermissionsAsync();

  if (foreground !== "granted") {
    return {
      foreground: foreground as LocationPermissionStatus,
      background: "denied",
    };
  }

  const { status: background } =
    await Location.requestBackgroundPermissionsAsync();
  return {
    foreground: foreground as LocationPermissionStatus,
    background: background as LocationPermissionStatus,
  };
}

/** Check current location permissions */
export async function checkAllLocationPermissions(): Promise<{
  foreground: LocationPermissionStatus;
  background: LocationPermissionStatus;
}> {
  const { status: foreground } = await Location.getForegroundPermissionsAsync();
  const { status: background } = await Location.getBackgroundPermissionsAsync();
  return {
    foreground: foreground as LocationPermissionStatus,
    background: background as LocationPermissionStatus,
  };
}

/** Open device settings */
export function openAppSettings(): void {
  if (Platform.OS === "ios") {
    Linking.openURL("app-settings:");
  } else {
    Linking.openSettings();
  }
}

/** Show permission denied alert */
export function showPermissionDeniedAlert(): void {
  Alert.alert(
    "Permission requise",
    "Strive a besoin d'accéder à votre localisation pour enregistrer vos activités.",
    [
      { text: "Annuler", style: "cancel" },
      { text: "Ouvrir les paramètres", onPress: openAppSettings },
    ],
  );
}
