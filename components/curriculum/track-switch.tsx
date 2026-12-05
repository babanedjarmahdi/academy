"use client";

import { CURRICULA } from "@/data";
import { useActiveTrack } from "@/context/track-provider";
import { cn } from "@/lib/utils";

/**
 * Segmented switch that changes which track the dashboard reports on.
 * The selection is persisted in localStorage by TrackProvider.
 */
export function TrackSwitch({
  className,
  size = "default",
}: {
  className?: string;
  size?: "default" | "sm";
}) {
  const { trackId, setTrackId } = useActiveTrack();

  return (
    <div
      role="tablist"
      aria-label="Learning track"
      className={cn(
        "flex flex-wrap items-center gap-1 rounded-xl border border-border/40 bg-secondary/40 p-1",
        className
      )}
    >
      {CURRICULA.map((track) => {
        const Icon = track.icon;
        const active = track.id === trackId;
        return (
          <button
            key={track.id}
            type="button"
            role="tab"
            aria-selected={active}
            title={track.title}
            onClick={() => setTrackId(track.id)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg font-medium transition-colors",
              size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-sm",
              active
                ? "bg-card font-semibold"
                : "text-muted-foreground hover:text-foreground"
            )}
            style={
              active
                ? {
                    color: track.color,
                    boxShadow: `inset 0 0 0 1px ${track.color}55`,
                  }
                : undefined
            }
          >
            <Icon className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
            <span>{track.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
