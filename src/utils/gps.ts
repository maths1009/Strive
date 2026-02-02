import type { GpsPoint } from "@/types";

/** Calculate distance between two coordinates using Haversine formula */
export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Calculate total distance from GPS points array */
export function totalDistance(points: GpsPoint[]): number {
  if (points.length < 2) return 0;

  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += haversineDistance(
      points[i - 1].latitude,
      points[i - 1].longitude,
      points[i].latitude,
      points[i].longitude,
    );
  }
  return total;
}

/** Convert m/s to km/h */
export function msToKmh(speedMs: number): number {
  return speedMs * 3.6;
}

/** Convert speed to pace (min/km) */
export function speedToPace(speedMs: number): {
  minutes: number;
  seconds: number;
} {
  if (speedMs <= 0) return { minutes: 0, seconds: 0 };

  const paceSeconds = 1000 / speedMs;
  return {
    minutes: Math.floor(paceSeconds / 60),
    seconds: Math.floor(paceSeconds % 60),
  };
}
