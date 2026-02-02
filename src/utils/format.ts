import { msToKmh, speedToPace } from "./gps";

/** Format distance for display */
export function formatDistance(meters: number): string {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${Math.round(meters)} m`;
}

/** Format duration as HH:MM:SS or MM:SS */
export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/** Format speed as km/h */
export function formatSpeed(speedMs: number): string {
  return `${msToKmh(speedMs).toFixed(1)} km/h`;
}

/** Format pace as min:sec /km */
export function formatPace(speedMs: number): string {
  const pace = speedToPace(speedMs);
  if (pace.minutes === 0 && pace.seconds === 0) return "--:-- /km";
  return `${pace.minutes}:${pace.seconds.toString().padStart(2, "0")} /km`;
}

/** Generate unique ID */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/** Simple hash for local password storage */
export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}
