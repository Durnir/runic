"use client";

import { Checkbox as Primitive } from "@base-ui/react/checkbox";
import { cn } from "../../classes.js";
import { CheckMark } from "./marks.js";

export function Checkbox({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="checkbox"
      className={cn(
        "rush-control rush-checkbox peer relative inline-flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-rush-sm border border-rush-secondary text-rush-background after:absolute after:-inset-[6px] pointer-coarse:after:-inset-[14px] data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-invalid:border-rush-destructive data-checked:border-rush-signal data-checked:bg-rush-signal data-indeterminate:bg-rush-signal data-indeterminate:border-rush-signal",
        className,
      )}
      {...props}
    >
      <Primitive.Indicator
        keepMounted
        data-slot="checkbox-indicator"
        className="grid place-content-center"
      >
        <CheckMark etched indeterminate={props.indeterminate} />
      </Primitive.Indicator>
    </Primitive.Root>
  );
}
