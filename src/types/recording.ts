export interface GpsPoint {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number | null;
  speed: number | null;
  timestamp: number;
}

export interface PauseInterval {
  pausedAt: number;
  resumedAt: number | null;
}

export interface Activity {
  id: string;
  type: import("./activity").ActivityType;
  title: string;
  startTime: number;
  endTime: number;
  duration: number;
  distance: number;
  averageSpeed: number;
  maxSpeed: number;
  gpsPoints: GpsPoint[];
  pauseIntervals: PauseInterval[];
  createdAt: number;
}

export interface ActivityStats {
  totalDistance: number;
  totalDuration: number;
  totalActivities: number;
  averageSpeed: number;
  activitiesByType: Record<import("./activity").ActivityType, number>;
}

export type RecordingStatus = "idle" | "recording" | "paused";
