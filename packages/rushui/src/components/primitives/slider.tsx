"use client";

import { Slider as Primitive } from "@base-ui/react/slider";
import type { CSSProperties } from "react";
import { cn } from "../../classes.js";

type SliderProps<Value extends number | readonly number[]> = Primitive.Root.Props<Value> &
  Pick<Primitive.Thumb.Props, "getAriaLabel" | "getAriaValueText">;

/** Tells the track's tiles where the first and last handles are, from 0 to 1. */
function trackStyle({ values, min, max }: Primitive.Track.State) {
  const at = (value = min) => (max > min ? (value - min) / (max - min) : 0);
  return { "--rush-from": at(values[0]), "--rush-to": at(values.at(-1)) } as CSSProperties;
}

export function Slider<Value extends number | readonly number[] = number>({
  className,
  defaultValue,
  value,
  getAriaLabel,
  getAriaValueText,
  ...props
}: SliderProps<Value>) {
  const values = value ?? defaultValue;
  const count = typeof values === "number" || values === undefined ? 1 : values.length;
  return (
    <Primitive.Root
      data-slot="slider"
      thumbAlignment="edge"
      className={cn(
        "w-full data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-fit",
        className,
      )}
      value={value}
      defaultValue={defaultValue}
      {...props}
    >
      <Primitive.Control
        data-slot="slider-control"
        className="rush-slider relative flex h-(--rush-box-height) w-full touch-none select-none items-center pointer-coarse:min-h-11 data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-(--rush-box-height) data-[orientation=vertical]:flex-col pointer-coarse:data-[orientation=vertical]:min-w-11"
      >
        <Primitive.Track
          data-slot="slider-track"
          data-range={count > 1 ? "" : undefined}
          className="rush-slider-track"
          style={trackStyle}
        >
          <Primitive.Indicator data-slot="slider-range" className="rush-slider-range" />
        </Primitive.Track>
        {Array.from({ length: count }, (_, index) => (
          <Primitive.Thumb
            // biome-ignore lint/suspicious/noArrayIndexKey: Base UI tracks thumb identity by its index, including when its value changes.
            key={index}
            index={index}
            data-slot="slider-thumb"
            aria-label={props["aria-label"]}
            aria-labelledby={getAriaLabel ? undefined : props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
            getAriaLabel={getAriaLabel}
            getAriaValueText={getAriaValueText}
            className="rush-control rush-grip shrink-0"
          />
        ))}
      </Primitive.Control>
    </Primitive.Root>
  );
}
