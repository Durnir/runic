import type { ComponentProps, CSSProperties } from "react";
import { cn } from "../../classes.js";

export type MeterSegment = {
  /** How many units this segment fills. */
  value: number;
  /** Any CSS colour. */
  color: string;
  /** Spoken after the value, such as "tanks" in "2 tanks". */
  label: string;
};

export type SegmentedMeterLayout = "auto" | "cells" | "runs";

/** The cell width, in CSS pixels, below which an automatic meter draws proportional runs. */
export const SEGMENTED_METER_MIN_CELL = 3;

export type SegmentedMeterRun = MeterSegment & {
  /** The units drawn, after anything past the total is cut off. */
  drawn: number;
  /** The share of the track, from 0 to 1. */
  fraction: number;
};

/**
 * Splits the segments into the runs a meter draws. Empty segments are skipped
 * and anything past the total is cut off, so the runs never overfill.
 */
export function segmentedMeterRuns(total: number, segments: readonly MeterSegment[]) {
  const size = Math.max(0, total);
  const runs: SegmentedMeterRun[] = [];
  let used = 0;
  for (const segment of segments) {
    const value = Math.max(0, segment.value);
    const drawn = Math.min(value, size - used);
    if (drawn > 0) {
      runs.push({ ...segment, value, drawn, fraction: size ? drawn / size : 0 });
      used += drawn;
    }
  }
  const filled = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0);
  return { runs, filled, empty: size - used, over: Math.max(0, filled - size) };
}

/** The spoken summary: "10 of 20: 2 tanks, 3 healers, 5 damage". */
export function segmentedMeterLabel(total: number, segments: readonly MeterSegment[]) {
  const parts = segments
    .filter((segment) => segment.value > 0)
    .map((segment) => `${segment.value} ${segment.label}`);
  const filled = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0);
  return `${filled} of ${total}${parts.length ? `: ${parts.join(", ")}` : ""}`;
}

/**
 * Whether a meter draws one cell per unit or proportional runs. An automatic
 * meter whose track width is known draws runs once cells would be thinner than
 * `minCell`. The stylesheet makes the same switch in the browser from the
 * meter's own width.
 */
export function segmentedMeterLayout(
  total: number,
  layout: SegmentedMeterLayout = "auto",
  width?: number,
  minCell = SEGMENTED_METER_MIN_CELL,
): "cells" | "runs" {
  if (layout !== "auto") return layout;
  if (width == null || total <= 0) return "cells";
  return width / total >= minCell ? "cells" : "runs";
}

type SegmentedMeterProps = Omit<ComponentProps<"div">, "children"> & {
  /** The capacity the segments fill against. */
  total: number;
  /** The filled parts in order, each with a value, a colour and a spoken label. */
  segments: readonly MeterSegment[];
  /** Shows the filled count against the total, such as "10/20". */
  showCount?: boolean;
  /** Overrides the generated spoken label. */
  label?: string;
  /** A cancelled or closed record: segments become hollow and the colours step back. */
  disabled?: boolean;
  /**
   * `cells` draws one cell per unit, `runs` one proportional run per segment,
   * and `auto` (the default) draws cells until they get thinner than 3px.
   */
  layout?: SegmentedMeterLayout;
};

/** A hairline split into coloured segments, filled against a total. */
export function SegmentedMeter({
  total,
  segments,
  showCount = false,
  label,
  disabled = false,
  layout = "auto",
  className,
  style,
  ...props
}: SegmentedMeterProps) {
  const { runs, filled, empty, over } = segmentedMeterRuns(total, segments);
  return (
    <div
      data-slot="segmented-meter"
      data-layout={layout}
      data-disabled={disabled ? "" : undefined}
      data-over={over ? "" : undefined}
      className={cn("flex min-w-0 items-center gap-2.5 font-runic text-runic-ink", className)}
      style={
        {
          "--runic-meter-total": Math.max(1, total),
          "--runic-meter-min-cell": `${SEGMENTED_METER_MIN_CELL}px`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div
        role="img"
        aria-label={label ?? segmentedMeterLabel(total, segments)}
        data-slot="segmented-meter-track"
        className="runic-meter-track"
      >
        {runs.map((run, index) => (
          <span
            // Segments carry no id and may repeat a colour or label.
            // biome-ignore lint/suspicious/noArrayIndexKey: runs keep their order
            key={index}
            data-slot="segmented-meter-run"
            className="runic-meter-run"
            style={{ flexGrow: run.drawn, "--runic-meter-color": run.color } as CSSProperties}
          />
        ))}
        {empty > 0 && <span className="runic-meter-rest" style={{ flexGrow: empty }} />}
      </div>
      {showCount && (
        <span
          aria-hidden="true"
          data-slot="segmented-meter-count"
          className="font-runic-mono text-xs whitespace-nowrap text-runic-secondary tabular-nums"
        >
          <span className="font-medium text-runic-ink">{filled}</span>/{total}
        </span>
      )}
    </div>
  );
}
