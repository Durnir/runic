"use client";

import { ToggleGroup as Primitive } from "@base-ui/react/toggle-group";
import { createContext, useContext } from "react";
import { cn } from "../../classes.js";
import { useMergedRef, useStrokeGlide } from "./glide.js";
import { Toggle, type ToggleProps } from "./toggle.js";

type Options = Pick<ToggleProps, "size" | "variant"> & {
  /**
   * The gap between items in quarters of a rem, as in Tailwind’s spacing scale.
   * `0` joins the items into one bordered group.
   */
  spacing?: number;
  orientation?: "horizontal" | "vertical";
};
const GroupOptions = createContext<Options>({});

export function ToggleGroup<Value extends string>({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ref,
  ...props
}: Primitive.Props<Value> & Options) {
  const glide = useMergedRef(ref, useStrokeGlide());
  return (
    <Primitive
      ref={glide}
      data-slot="toggle-group"
      className={cn(
        "inline-flex w-fit items-center data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      orientation={orientation}
      style={(state) => ({
        gap: `${spacing * 0.25}rem`,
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
  return (
    <Toggle
      data-slot="toggle-group-item"
      size={size ?? options.size}
      variant={variant ?? options.variant}
      className={cn(
        "relative focus-visible:z-10",
        options.spacing === 0 &&
          (options.orientation === "vertical"
            ? "rounded-none first:rounded-t-runic-button last:rounded-b-runic-button not-first:-mt-px"
            : "rounded-none first:rounded-s-runic-button last:rounded-e-runic-button not-first:-ms-px"),
        className,
      )}
      {...props}
    />
  );
}
