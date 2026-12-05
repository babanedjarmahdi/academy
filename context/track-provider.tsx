"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRICULA,
  DEFAULT_TRACK_ID,
  getCurriculum,
  type CurriculumTrack,
} from "@/data";

const TRACK_STORAGE_KEY = "nexus:track";

interface TrackValue {
  trackId: string;
  track: CurriculumTrack;
  setTrackId: (trackId: string) => void;
}

const TrackContext = createContext<TrackValue | null>(null);

/**
 * Remembers which curriculum track the dashboard is currently focused on.
 * Kept separate from the academy state so switching tracks never touches
 * lesson progress, XP or achievements.
 */
export function TrackProvider({ children }: { children: ReactNode }) {
  const [trackId, setTrackIdState] = useState(DEFAULT_TRACK_ID);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(TRACK_STORAGE_KEY);
      if (saved && getCurriculum(saved)) setTrackIdState(saved);
    } catch {
      // storage unavailable - keep the default track
    }
  }, []);

  const setTrackId = useCallback((next: string) => {
    if (!getCurriculum(next)) return;
    setTrackIdState(next);
    try {
      window.localStorage.setItem(TRACK_STORAGE_KEY, next);
    } catch {
      // storage unavailable - selection still applies for this session
    }
  }, []);

  const value = useMemo<TrackValue>(() => {
    const track = getCurriculum(trackId) ?? CURRICULA[0];
    return { trackId: track.id, track, setTrackId };
  }, [trackId, setTrackId]);

  return <TrackContext.Provider value={value}>{children}</TrackContext.Provider>;
}

export function useActiveTrack(): TrackValue {
  const ctx = useContext(TrackContext);
  if (!ctx) {
    throw new Error("useActiveTrack must be used within TrackProvider");
  }
  return ctx;
}
