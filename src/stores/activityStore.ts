import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LocationService } from "@/services";
import {
  totalDistance,
  haversineDistance,
  generateId,
  formatDuration,
} from "@/utils";
import { GPS } from "@/constants";
import {
  startActivity,
  updateActivity,
  stopActivity,
} from "expo-live-activity";

import type {
  Activity,
  ActivityType,
  GpsPoint,
  PauseInterval,
  RecordingStatus,
  ActivityStats,
} from "@/types";

function getDefaultTitle(type: ActivityType): string {
  const labels: Record<ActivityType, string> = {
    running: "Course",
    cycling: "Sortie vélo",
    walking: "Marche",
    hiking: "Randonnée",
  };
  const hour = new Date().getHours();
  const period =
    hour >= 5 && hour < 12
      ? "matinale"
      : hour >= 12 && hour < 14
        ? "de midi"
        : hour >= 14 && hour < 18
          ? "de l'après-midi"
          : hour >= 18 && hour < 22
            ? "du soir"
            : "nocturne";
  return `${labels[type]} ${period}`;
}

interface ActivityState {
  status: RecordingStatus;
  activityType: ActivityType;
  startTime: number | null;
  pausedAt: number | null;
  totalPausedDuration: number;
  gpsPoints: GpsPoint[];
  pauseIntervals: PauseInterval[];
  currentDistance: number;
  currentDuration: number;
  currentSpeed: number;
  maxSpeed: number;
  activities: Activity[];
  currentLiveActivityId: string | null;

  setActivityType: (type: ActivityType) => void;
  startRecording: () => Promise<boolean>;
  pauseRecording: () => void;
  resumeRecording: () => void;
  stopRecording: () => Activity | null;
  cancelRecording: () => void;
  updateLiveMetrics: () => void;
  deleteActivity: (id: string) => void;
  getGlobalStats: () => ActivityStats;
  getActivitiesByDate: (date: string) => Activity[];
  simulateMovement: (direction: "north" | "south" | "east" | "west") => void;
}

let unsubscribe: (() => void) | null = null;
let metricInterval: ReturnType<typeof setInterval> | null = null;

export const useActivityStore = create<ActivityState>()(
  persist(
    (set, get) => ({
      status: "idle",
      activityType: "running",
      startTime: null,
      pausedAt: null,
      totalPausedDuration: 0,
      gpsPoints: [],
      pauseIntervals: [],
      currentDistance: 0,
      currentDuration: 0,
      currentSpeed: 0,
      maxSpeed: 0,
      activities: [],
      currentLiveActivityId: null,

      setActivityType: (type) => set({ activityType: type }),

      startRecording: async () => {
        if (get().status !== "idle") return false;

        const started = await LocationService.startForegroundTracking();
        if (!started) return false;

        await LocationService.startBackgroundTracking();

        set({
          status: "recording",
          startTime: Date.now(),
          pausedAt: null,
          totalPausedDuration: 0,
          gpsPoints: [],
          pauseIntervals: [],
          currentDistance: 0,
          currentDuration: 0,
          currentSpeed: 0,
          maxSpeed: 0,
        });

        // Start Live Activity
        try {
          const liveId = await startActivity(
            {
              title: "0.00 km",
              subtitle: "00:00",
            },
            {
              // Config if needed, e.g. dismissTime
            },
          );
          if (liveId) set({ currentLiveActivityId: liveId });
        } catch (e) {
          console.warn("Failed to start Live Activity", e);
        }

        unsubscribe = LocationService.onLocationUpdate((point) => {
          const state = get();
          if (state.status !== "recording") return;

          const points = [...state.gpsPoints];

          if (points.length > 0) {
            const last = points[points.length - 1];
            if (
              haversineDistance(
                last.latitude,
                last.longitude,
                point.latitude,
                point.longitude,
              ) < GPS.MIN_DISTANCE_BETWEEN_POINTS
            ) {
              return;
            }
          }

          points.push(point);

          set({
            gpsPoints: points,
            currentDistance: totalDistance(points),
            currentSpeed: point.speed || 0,
            maxSpeed: Math.max(state.maxSpeed, point.speed || 0),
          });
        });

        metricInterval = setInterval(() => get().updateLiveMetrics(), 1000);
        return true;
      },

      pauseRecording: () => {
        const state = get();
        if (state.status !== "recording") return;

        const now = Date.now();
        set({
          status: "paused",
          pausedAt: now,
          pauseIntervals: [
            ...state.pauseIntervals,
            { pausedAt: now, resumedAt: null },
          ],
        });

        const stateWithPause = get();
        if (stateWithPause.currentLiveActivityId) {
          updateActivity(stateWithPause.currentLiveActivityId, {
            title: `${(stateWithPause.currentDistance / 1000).toFixed(2)} km`,
            subtitle: "PAUSE",
          });
        }
      },

      resumeRecording: () => {
        const state = get();
        if (state.status !== "paused" || !state.pausedAt) return;

        const now = Date.now();
        const intervals = [...state.pauseIntervals];
        if (intervals.length > 0)
          intervals[intervals.length - 1].resumedAt = now;

        set({
          status: "recording",
          pausedAt: null,
          totalPausedDuration:
            state.totalPausedDuration + (now - state.pausedAt),
          pauseIntervals: intervals,
        });
      },

      stopRecording: () => {
        const state = get();
        if (state.status === "idle" || !state.startTime) return null;

        LocationService.stopTracking();
        if (unsubscribe) {
          unsubscribe();
          unsubscribe = null;
        }
        if (metricInterval) {
          clearInterval(metricInterval);
          metricInterval = null;
        }

        const endTime = Date.now();
        let finalPausedDuration = state.totalPausedDuration;
        if (state.status === "paused" && state.pausedAt) {
          finalPausedDuration += endTime - state.pausedAt;
        }

        // End Live Activity
        if (state.currentLiveActivityId) {
          const distKm = (state.currentDistance / 1000).toFixed(2);
          const duration = Math.floor(
            (endTime - state.startTime - finalPausedDuration) / 1000,
          );

          try {
            stopActivity(state.currentLiveActivityId, {
              title: `${distKm} km`,
              subtitle: formatDuration(duration),
            });
            set({ currentLiveActivityId: null });
          } catch {}
        }

        let savedActivity: Activity | null = null;

        if (state.gpsPoints.length >= 2) {
          const duration = Math.floor(
            (endTime - state.startTime - finalPausedDuration) / 1000,
          );
          const distance = totalDistance(state.gpsPoints);

          savedActivity = {
            id: generateId(),
            type: state.activityType,
            title: getDefaultTitle(state.activityType),
            startTime: state.startTime,
            endTime,
            duration,
            distance,
            averageSpeed: duration > 0 ? distance / duration : 0,
            maxSpeed: state.maxSpeed,
            gpsPoints: state.gpsPoints,
            pauseIntervals: state.pauseIntervals,
            createdAt: Date.now(),
          };

          set({ activities: [savedActivity, ...state.activities] });
        }

        set({
          status: "idle",
          startTime: null,
          pausedAt: null,
          totalPausedDuration: 0,
          gpsPoints: [],
          pauseIntervals: [],
          currentDistance: 0,
          currentDuration: 0,
          currentSpeed: 0,
          maxSpeed: 0,
        });

        return savedActivity;
      },

      cancelRecording: () => {
        LocationService.stopTracking();
        if (unsubscribe) {
          unsubscribe();
          unsubscribe = null;
        }
        if (metricInterval) {
          clearInterval(metricInterval);
          metricInterval = null;
        }

        set({
          status: "idle",
          startTime: null,
          pausedAt: null,
          totalPausedDuration: 0,
          gpsPoints: [],
          pauseIntervals: [],
          currentDistance: 0,
          currentDuration: 0,
          currentSpeed: 0,
          maxSpeed: 0,
        });
      },

      updateLiveMetrics: () => {
        const state = get();
        if (state.status === "idle" || !state.startTime) return;

        const now = Date.now();
        const duration =
          state.status === "paused" && state.pausedAt
            ? (state.pausedAt - state.startTime - state.totalPausedDuration) /
              1000
            : (now - state.startTime - state.totalPausedDuration) / 1000;

        set({ currentDuration: Math.max(0, duration) });

        // Update Live Activity
        if (state.status === "recording" && state.currentLiveActivityId) {
          const distKm = (state.currentDistance / 1000).toFixed(2);
          const durStr = formatDuration(Math.floor(duration));

          updateActivity(state.currentLiveActivityId, {
            title: `${distKm} km`,
            subtitle: durStr,
          });
        }
      },

      deleteActivity: (id) =>
        set({ activities: get().activities.filter((a) => a.id !== id) }),

      getGlobalStats: () => {
        const { activities } = get();
        const stats: ActivityStats = {
          totalDistance: 0,
          totalDuration: 0,
          totalActivities: activities.length,
          averageSpeed: 0,
          activitiesByType: { running: 0, cycling: 0, walking: 0, hiking: 0 },
        };

        activities.forEach((a) => {
          stats.totalDistance += a.distance;
          stats.totalDuration += a.duration;
          stats.activitiesByType[a.type]++;
        });

        if (stats.totalDuration > 0)
          stats.averageSpeed = stats.totalDistance / stats.totalDuration;
        return stats;
      },

      getActivitiesByDate: (dateStr) => {
        // dateStr should be YYYY-MM-DD
        const { activities } = get();
        return activities.filter((a) => {
          const date = new Date(a.startTime);
          const y = date.getFullYear();
          const m = String(date.getMonth() + 1).padStart(2, "0");
          const d = String(date.getDate()).padStart(2, "0");
          return `${y}-${m}-${d}` === dateStr;
        });
      },

      simulateMovement: (direction) => {
        const { gpsPoints } = get();
        // Default start if no points
        const last =
          gpsPoints.length > 0
            ? gpsPoints[gpsPoints.length - 1]
            : { latitude: 48.8566, longitude: 2.3522 }; // Paris

        const STEP = 0.0002; // Roughly 20 meters
        let newLat = last.latitude;
        let newLng = last.longitude;

        switch (direction) {
          case "north":
            newLat += STEP;
            break;
          case "south":
            newLat -= STEP;
            break;
          case "east":
            newLng += STEP;
            break;
          case "west":
            newLng -= STEP;
            break;
        }

        LocationService.mockLocationUpdate(newLat, newLng);
      },
    }),
    {
      name: "strive-activities",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        activities: state.activities,
        activityType: state.activityType,
      }),
    },
  ),
);
