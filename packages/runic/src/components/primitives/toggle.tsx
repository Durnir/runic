"use client";

import { Toggle as Primitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../classes.js";

export const toggleVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-runic-button border border-transparent font-runic text-sm font-medium whitespace-nowrap text-runic-ink not-aria-pressed:hover:bg-runic-hover aria-pressed:bg-runic-inlay aria-pressed:text-runic-ink runic-control runic-button disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:min-w-11 [&_svg]:pointer-events-none [&_svg]:size-4",
  {
    variants: {
      /** `default` is borderless. `outline` adds a border and a surface fill. */
      variant: { default: "", outline: "border-runic-input bg-runic-surface" },
      /** The height and padding. Coarse pointers always get a 44px target. */
      size: {
        sm: "min-h-7 min-w-7 px-2 text-xs",
        default: "min-h-8 min-w-8 px-3",
        lg: "min-h-9 min-w-9 px-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export type ToggleProps = Primitive.Props & VariantProps<typeof toggleVariants>;

export function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return (
    <Primitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
}
