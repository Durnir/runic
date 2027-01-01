"use client";

import { Toggle as Primitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../classes.js";
import { TileMark } from "./marks.js";

export const toggleVariants = cva(
  [
    "rush-control rush-button rush-tile relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-rush-button font-rush font-semibold whitespace-nowrap text-rush-ink aria-pressed:text-rush-on-lead",
    "pointer-coarse:min-h-11 pointer-coarse:min-w-11 disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-5",
  ],
  {
    variants: {
      /** `default` is a plain tile. `outline` draws its edge, for where a plain tile would not show. */
      variant: {
        default: "",
        outline:
          "bg-transparent inset-ring-2 inset-ring-rush-input not-aria-pressed:hover:bg-rush-muted",
      },
      /** The height: 36px for `sm`, 48px for `default` and 56px for `lg`. Coarse pointers always get a 44px target. */
      size: {
        sm: "min-h-9 min-w-9 px-3 text-sm [&_svg]:size-4.5",
        default: "min-h-12 min-w-12 px-4 text-[0.9375rem]",
        lg: "min-h-14 min-w-14 px-5 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ToggleProps = Primitive.Props & VariantProps<typeof toggleVariants>;

export function Toggle({ className, variant, size, children, ...props }: ToggleProps) {
  return (
    <Primitive
      data-slot="toggle"
      data-size={size ?? "default"}
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    >
      <TileMark />
      <span className="rush-tile-label">{children}</span>
    </Primitive>
  );
}
