import * as Location from "expo-location";
import * as TaskManager from "expo-task-manager";
import { GPS } from "@/constants";
import type { GpsPoint } from "@/types";

type LocationCallback = (point: GpsPoint) => void;

let callbacks: LocationCallback[] = [];
let subscription: Location.LocationSubscription | null = null;

TaskManager.defineTask(GPS.BACKGROUND_TASK_NAME, async ({ data, error }) => {
  if (error) return;

  if (data) {
    const { locations } = data as { locations: Location.LocationObject[] };
    locations.forEach((loc) => {
      const point = toGpsPoint(loc);
      if (isValidPoint(point)) {
        callbacks.forEach((cb) => cb(point));
      }
    });
  }
});

function toGpsPoint(location: Location.LocationObject): GpsPoint {
  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    altitude: location.coords.altitude,
    accuracy: location.coords.accuracy,
    speed: location.coords.speed,
    timestamp: location.timestamp,
  };
}

function isValidPoint(point: GpsPoint): boolean {
  return !point.accuracy || point.accuracy <= GPS.MAX_ACCURACY_THRESHOLD;
}

/** Register callback for GPS updates */
export function onLocationUpdate(callback: LocationCallback): () => void {
  callbacks.push(callback);
  return () => {
    callbacks = callbacks.filter((cb) => cb !== callback);
  };
}

/** Manually emit a location update (DEV ONLY) */
export function mockLocationUpdate(
  lat: number,
  lng: number,
  speed: number = 2.5, // ~9km/h jogging speed
) {
  const point: GpsPoint = {
    latitude: lat,
    longitude: lng,
    altitude: 50,
    accuracy: 5,
    speed: speed,
    timestamp: Date.now(),
  };
  callbacks.forEach((cb) => cb(point));
}

/** Start foreground GPS tracking */
export async function startForegroundTracking(): Promise<boolean> {
  try {
    await stopTracking();

    subscription = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        timeInterval: GPS.MOVING_INTERVAL_MS,
        distanceInterval: GPS.MIN_DISTANCE_BETWEEN_POINTS,
      },
      (location) => {
        const point = toGpsPoint(location);
        if (isValidPoint(point)) {
          callbacks.forEach((cb) => cb(point));
        }
      },
    );

    return true;
  } catch {
    return false;
  }
}

/** Start background GPS tracking */
export async function startBackgroundTracking(): Promise<boolean> {
  try {
    if (!TaskManager.isTaskDefined(GPS.BACKGROUND_TASK_NAME)) return false;

    const hasStarted = await Location.hasStartedLocationUpdatesAsync(
      GPS.BACKGROUND_TASK_NAME,
    );
    if (hasStarted) return true;

    await Location.startLocationUpdatesAsync(GPS.BACKGROUND_TASK_NAME, {
      accuracy: Location.Accuracy.BestForNavigation,
      timeInterval: GPS.MOVING_INTERVAL_MS,
      distanceInterval: GPS.MIN_DISTANCE_BETWEEN_POINTS,
      showsBackgroundLocationIndicator: true,
      foregroundService: {
        notificationTitle: "Strive - Activité en cours",
        notificationBody: "Enregistrement GPS actif",
        notificationColor: "#D64933",
      },
      pausesUpdatesAutomatically: false,
      activityType: Location.ActivityType.Fitness,
    });

    return true;
  } catch {
    return false;
  }
}

/** Stop all GPS tracking */
export async function stopTracking(): Promise<void> {
  if (subscription) {
    subscription.remove();
    subscription = null;
  }

  try {
    const hasStarted = await Location.hasStartedLocationUpdatesAsync(
      GPS.BACKGROUND_TASK_NAME,
    );
    if (hasStarted) {
      await Location.stopLocationUpdatesAsync(GPS.BACKGROUND_TASK_NAME);
    }
  } catch {}
}
