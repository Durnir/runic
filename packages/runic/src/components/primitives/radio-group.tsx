"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as Group } from "@base-ui/react/radio-group";
import { cn } from "../../classes.js";
import { useMergedRef, useStrokeGlide } from "./glide.js";

const RADIO_ITEMS = '[data-slot="radio-group-item"]';
const RADIO_MARK = '[data-slot="radio-group-indicator"]';

export function RadioGroup<Value>({ className, ref, ...props }: Group.Props<Value>) {
  // The dot travels to the newly checked radio as a short stroke.
  const glide = useMergedRef(ref, useStrokeGlide(RADIO_ITEMS, { mark: RADIO_MARK }));
  return (
    <Group
      ref={glide}
      data-slot="radio-group"
      className={cn("grid gap-3 font-runic text-sm text-runic-ink", className)}
      {...props}
    />
  );
}

export function RadioGroupItem<Value>({ className, ...props }: Radio.Root.Props<Value>) {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      className={cn(
        "runic-control runic-radio relative inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-runic-input bg-runic-surface after:absolute after:-inset-2 after:rounded-full pointer-coarse:after:-inset-[15px] data-checked:border-runic-signal data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-runic-destructive",
        className,
      )}
      {...props}
    >
      {/* The checked ring is etched by one accent stroke around the dot. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        className="runic-radio-ring pointer-events-none absolute -inset-px"
      >
        <circle cx="8" cy="8" r="7" pathLength={1} />
      </svg>
      <Radio.Indicator
        keepMounted
        data-slot="radio-group-indicator"
        className="runic-radio-mark size-1.5 rounded-full"
      />
    </Radio.Root>
  );
}
