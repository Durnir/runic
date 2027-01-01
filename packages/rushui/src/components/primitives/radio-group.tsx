"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as Group } from "@base-ui/react/radio-group";
import { type ReactNode, useId } from "react";
import { cn } from "../../classes.js";
import { useMergedRef, useStrokeGlide } from "./glide.js";

const RADIO_ITEMS = '[data-slot="radio-group-item"]';
const RADIO_MARK = '[data-slot="radio-group-indicator"]';

export function RadioGroup<Value>({ className, ref, ...props }: Group.Props<Value>) {
  // The fill travels from the old radio to the newly checked one.
  const glide = useMergedRef(ref, useStrokeGlide(RADIO_ITEMS, { mark: RADIO_MARK }));
  return (
    <Group
      ref={glide}
      data-slot="radio-group"
      className={cn("rush-radio-group font-rush text-sm text-rush-ink", className)}
      {...props}
    />
  );
}

/** A radio on its own. Name it with a Label, or use RadioGroupOption for a full row. */
export function RadioGroupItem<Value>({
  className,
  size = "default",
  ...props
}: Radio.Root.Props<Value> & {
  /** `sm` is 28px tall, for table rows and toolbars. Touch keeps a 44px target. */
  size?: "sm" | "default";
}) {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      data-size={size}
      className={cn(
        "rush-control rush-radio relative inline-grid shrink-0 cursor-pointer place-items-center after:absolute after:-inset-y-1 after:inset-x-0 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        size === "sm" && "pointer-coarse:after:-inset-x-1 pointer-coarse:after:-inset-y-2",
        className,
      )}
      {...props}
    >
      <Radio.Indicator
        keepMounted
        data-slot="radio-group-indicator"
        className="rush-radio-mark pointer-events-none"
      />
      <span aria-hidden="true" className="rush-radio-dot" />
    </Radio.Root>
  );
}

export type RadioGroupOptionProps<Value> = Omit<
  Radio.Root.Props<Value>,
  "children" | "className"
> & {
  className?: string;
  /** The choice’s name. It names the radio for screen readers. */
  children?: ReactNode;
  /** A line under the name, read as the radio’s description. */
  description?: ReactNode;
  /** Extra detail at the end of the body, such as a price. Read with the description. */
  detail?: ReactNode;
};

/** A choice as a row: the body tile holds the name, and the radio fills the tile beside it. */
export function RadioGroupOption<Value>({
  className,
  children,
  description,
  detail,
  ...props
}: RadioGroupOptionProps<Value>) {
  const id = useId();
  const described = [description != null && `${id}-hint`, detail != null && `${id}-detail`]
    .filter(Boolean)
    .join(" ");
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the radio is inside
    <label data-slot="radio-group-option" className={cn("rush-choice", className)}>
      <span data-slot="radio-group-option-body" className="rush-choice-body">
        <span className="flex items-center justify-between gap-3">
          <span className="grid min-w-0">
            <span id={`${id}-name`} className="text-[0.9375rem] font-semibold">
              {children}
            </span>
            {description != null && (
              <span id={`${id}-hint`} className="text-sm text-rush-secondary">
                {description}
              </span>
            )}
          </span>
          {detail != null && (
            <span id={`${id}-detail`} className="shrink-0 text-end tabular-nums">
              {detail}
            </span>
          )}
        </span>
      </span>
      <RadioGroupItem
        aria-labelledby={`${id}-name`}
        aria-describedby={described || undefined}
        {...props}
      />
    </label>
  );
}
