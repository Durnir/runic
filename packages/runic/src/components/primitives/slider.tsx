"use client";

import { Slider as Primitive } from "@base-ui/react/slider";
import { cn } from "../../classes.js";

type SliderProps<Value extends number | readonly number[]> = Primitive.Root.Props<Value> &
  Pick<Primitive.Thumb.Props, "getAriaLabel" | "getAriaValueText">;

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
        className="relative flex h-8 w-full touch-none select-none items-center pointer-coarse:min-h-11 data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-8 data-[orientation=vertical]:flex-col pointer-coarse:data-[orientation=vertical]:min-w-11"
      >
        <Primitive.Track
          data-slot="slider-track"
          className="runic-groove relative h-1 w-full overflow-hidden rounded-full bg-runic-muted data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"
        >
          <Primitive.Indicator
            data-slot="slider-range"
            className="h-full rounded-full bg-runic-signal data-[orientation=vertical]:w-full"
          />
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
            className="runic-control runic-grip block h-5 w-4 shrink-0 rounded-runic-button border data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-5"
          />
        ))}
      </Primitive.Control>
    </Primitive.Root>
  );
}
