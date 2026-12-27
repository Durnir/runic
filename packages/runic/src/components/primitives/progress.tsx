"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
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
        "flex w-full flex-wrap items-center gap-x-4 gap-y-2 font-runic text-sm text-runic-ink",
        className,
      )}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator
          style={
            fraction === null ? undefined : { width: "100%", transform: `scaleX(${fraction})` }
          }
        />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

/** A hairline; the progress is drawn along it as one accent stroke. */
function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative h-0.5 w-full overflow-hidden before:absolute before:inset-x-0 before:top-1/2 before:h-px before:-translate-y-1/2 before:bg-runic-border",
        className,
      )}
      data-slot="progress-track"
      {...props}
    />
  );
}

function ProgressIndicator({ className, ...props }: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "relative h-full rounded-[1px] bg-runic-signal runic-progress origin-left rtl:origin-right data-indeterminate:w-1/3 motion-safe:data-indeterminate:animate-[runic-progress_1.4s_ease-in-out_infinite_alternate]",
        className,
      )}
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
      className={cn("ms-auto font-runic-mono text-xs tabular-nums text-runic-secondary", className)}
      data-slot="progress-value"
      {...props}
    />
  );
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
