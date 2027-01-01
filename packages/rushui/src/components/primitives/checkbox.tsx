"use client";

import { Checkbox as Primitive } from "@base-ui/react/checkbox";
import { cn } from "../../classes.js";
import { CheckMark } from "./marks.js";

export function Checkbox({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="checkbox"
      className={cn(
        "rush-control rush-checkbox peer relative inline-grid shrink-0 cursor-pointer place-items-center after:absolute after:-inset-y-1 after:inset-x-0 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <Primitive.Indicator
        keepMounted
        data-slot="checkbox-indicator"
        className="grid place-content-center"
      >
        <CheckMark
          etched
          indeterminate={props.indeterminate}
          width="22"
          height="22"
          strokeWidth={2.25}
        />
      </Primitive.Indicator>
    </Primitive.Root>
  );
}
