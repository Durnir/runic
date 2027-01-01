"use client";

import { ToggleGroup as Primitive } from "@base-ui/react/toggle-group";
import { createContext, useContext } from "react";
import { cn } from "../../classes.js";
import { TILE_MARK, useMergedRef, useStrokeGlide } from "./glide.js";
import { Toggle, type ToggleProps } from "./toggle.js";

type Options = Pick<ToggleProps, "size" | "variant"> & {
  /**
   * The gap between items in quarters of a rem, as in Tailwind’s spacing scale.
   * Defaults to the 3px gap between tiles. `0` joins the items into one block,
   * with a 1px line between them.
   */
  spacing?: number;
  orientation?: "horizontal" | "vertical";
};
const TOGGLE_ITEMS = '[data-slot="toggle-group-item"]';
const GroupOptions = createContext<Options>({});

export function ToggleGroup<Value extends string>({
  className,
  variant,
  size,
  spacing,
  orientation = "horizontal",
  style,
  children,
  ref,
  ...props
}: Primitive.Props<Value> & Options) {
  // In a single choice, the fill travels from the old item to the new one.
  const glide = useMergedRef(ref, useStrokeGlide(TOGGLE_ITEMS, { mark: TILE_MARK }));
  return (
    <Primitive
      ref={glide}
      data-slot="toggle-group"
      className={cn(
        "isolate inline-flex w-fit max-w-full flex-wrap items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap data-[orientation=vertical]:items-stretch",
        className,
      )}
      orientation={orientation}
      style={(state) => ({
        gap: spacing === undefined ? "var(--rush-gap)" : spacing ? `${spacing * 0.25}rem` : "1px",
        ...(typeof style === "function" ? style(state) : style),
      })}
      {...props}
    >
      <GroupOptions value={{ variant, size, spacing, orientation }}>{children}</GroupOptions>
    </Primitive>
  );
}

export function ToggleGroupItem({ className, variant, size, ...props }: ToggleProps) {
  const options = useContext(GroupOptions);
  const look = variant ?? options.variant;
  const vertical = options.orientation === "vertical";
  return (
    <Toggle
      data-slot="toggle-group-item"
      size={size ?? options.size}
      variant={look}
      className={cn(
        options.spacing === 0 &&
          (vertical
            ? "rounded-none first:rounded-t-rush-button last:rounded-b-rush-button"
            : "rounded-none first:rounded-s-rush-button last:rounded-e-rush-button"),
        // Joined outlines overlap, so neighbours share one edge.
        options.spacing === 0 &&
          look === "outline" &&
          (vertical ? "not-first:-mt-[3px]" : "not-first:-ms-[3px]"),
        className,
      )}
      {...props}
    />
  );
}
