"use client";

import { Checkbox as Primitive } from "@base-ui/react/checkbox";
import { cn } from "../../classes.js";
import { RuneCheck } from "./marks.js";

export function Checkbox({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="checkbox"
      className={cn(
        "runic-control runic-checkbox peer relative inline-flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-runic-sm border border-runic-secondary text-runic-background after:absolute after:-inset-[6px] pointer-coarse:after:-inset-[14px] data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-runic-destructive data-checked:border-runic-signal data-checked:bg-runic-signal data-indeterminate:bg-runic-signal data-indeterminate:border-runic-signal",
        className,
      )}
      {...props}
    >
      <Primitive.Indicator
        keepMounted
        data-slot="checkbox-indicator"
        className="grid place-content-center"
      >
        <RuneCheck etched indeterminate={props.indeterminate} />
      </Primitive.Indicator>
    </Primitive.Root>
  );
}
