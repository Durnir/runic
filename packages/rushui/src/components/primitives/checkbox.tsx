"use client";

import { Checkbox as Primitive } from "@base-ui/react/checkbox";
import { cn } from "../../classes.js";
import { CheckMark } from "./marks.js";

export type CheckboxProps = Primitive.Root.Props & {
  /** `sm` is 28px tall, for table rows and toolbars. Touch keeps a 44px target. */
  size?: "sm" | "default";
};

export function Checkbox({ className, size = "default", ...props }: CheckboxProps) {
  return (
    <Primitive.Root
      data-slot="checkbox"
      data-size={size}
      className={cn(
        "rush-control rush-checkbox peer relative inline-grid shrink-0 cursor-pointer place-items-center after:absolute after:-inset-y-1 after:inset-x-0 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        size === "sm" && "pointer-coarse:after:-inset-x-1 pointer-coarse:after:-inset-y-2",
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
