"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import type { CSSProperties } from "react";
import { cn } from "../../classes.js";

function Progress({ className, children, value, ...props }: ProgressPrimitive.Root.Props) {
  const { min = 0, max = 100 } = props;
  const fraction =
    value != null && Number.isFinite(value)
      ? Math.max(0, Math.min(1, (value - min) / (max - min) || 0))
      : null;
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn(
        "flex w-full flex-wrap items-center gap-x-4 gap-y-2 font-rush text-sm text-rush-ink",
        className,
      )}
      {...props}
    >
      {children}
      <ProgressTrack style={{ "--rush-progress": fraction ?? 0 } as CSSProperties}>
        {/* The fill is as wide as the track and slides, so it has no width to animate. */}
        <ProgressIndicator style={fraction === null ? undefined : { width: "100%" }} />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

/** What is left, as a plain tile. The indicator is the tile for what is done. */
function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn("rush-progress-track", className)}
      data-slot="progress-track"
      {...props}
    />
  );
}

/** The lead tile for what is done, with an ink end. It slides along the track. */
function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("rush-progress", className)}
      {...props}
    />
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn("ms-auto font-rush-mono text-xs tabular-nums text-rush-secondary", className)}
      data-slot="progress-value"
      {...props}
    />
  );
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
