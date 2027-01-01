"use client";

import { Switch as Primitive } from "@base-ui/react/switch";
import { cn } from "../../classes.js";

export function Switch({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="switch"
      className={cn(
        "rush-control rush-switch relative inline-grid shrink-0 cursor-pointer grid-cols-2 after:absolute after:-inset-y-1 after:inset-x-0 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="rush-switch-tile" />
      <span aria-hidden="true" className="rush-switch-tile" />
      <Primitive.Thumb data-slot="switch-thumb" className="rush-thumb" />
    </Primitive.Root>
  );
}
