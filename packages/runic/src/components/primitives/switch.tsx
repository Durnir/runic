"use client";

import { Switch as Primitive } from "@base-ui/react/switch";
import { cn } from "../../classes.js";

export function Switch({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="switch"
      className={cn(
        "runic-control runic-switch relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center rounded-runic-button bg-runic-muted p-[2px] after:absolute after:-inset-x-0.5 after:-inset-y-[11px] data-checked:bg-runic-signal data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <Primitive.Thumb
        data-slot="switch-thumb"
        className="runic-thumb size-[18px] rounded-[max(0px,calc(var(--runic-button-radius)_-_2px))]"
      />
    </Primitive.Root>
  );
}
