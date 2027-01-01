"use client";

import { Switch as Primitive } from "@base-ui/react/switch";
import { cn } from "../../classes.js";

export type SwitchProps = Primitive.Root.Props & {
  /** `sm` is 28px tall, for table rows and toolbars. Touch keeps a 44px target. */
  size?: "sm" | "default";
};

export function Switch({ className, size = "default", ...props }: SwitchProps) {
  return (
    <Primitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "rush-control rush-switch relative inline-block shrink-0 align-middle cursor-pointer after:absolute after:-inset-y-1 after:inset-x-0 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        size === "sm" && "pointer-coarse:after:-inset-y-2",
        className,
      )}
      {...props}
    >
      <Primitive.Thumb data-slot="switch-thumb" className="rush-thumb" />
    </Primitive.Root>
  );
}
