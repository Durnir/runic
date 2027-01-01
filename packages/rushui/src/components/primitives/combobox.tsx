"use client";

import { Combobox as Primitive } from "@base-ui/react/combobox";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";
import { CheckMark } from "./marks.js";

export const Combobox = Primitive.Root;
export const ComboboxList = Primitive.List;
export function ComboboxGroup(props: Primitive.Group.Props) {
  return <Primitive.Group data-slot="combobox-group" {...props} />;
}
/** A group's name, set like a Select group label. */
export function ComboboxGroupLabel({ className, ...props }: Primitive.GroupLabel.Props) {
  return (
    <Primitive.GroupLabel
      data-slot="combobox-group-label"
      className={cn(
        "px-3.5 pt-3 pb-1 text-[0.8125rem] font-semibold text-rush-secondary",
        className,
      )}
      {...props}
    />
  );
}
export const ComboboxValue = Primitive.Value;
export function ComboboxClear({ className, ...props }: Primitive.Clear.Props) {
  return <Primitive.Clear className={cn("rush-control", className)} {...props} />;
}

export function ComboboxInput({
  className,
  size = "default",
  triggerLabel = "Show options",
  ...props
}: Omit<Primitive.Input.Props, "size"> & {
  /** `sm` is 36px tall, to sit beside small buttons. Touch keeps a 44px height. */
  size?: "sm" | "default";
  /** The accessible name of the button that opens the list. */
  triggerLabel?: string;
}) {
  return (
    <Primitive.InputGroup data-size={size} className="rush-combo w-full">
      <Primitive.Input
        data-slot="combobox-input"
        data-size={size}
        className={cn(textField, className)}
        {...props}
      />
      <Primitive.Trigger
        aria-label={triggerLabel}
        // In a Field, Base UI would name this button after the field, like the input.
        aria-labelledby={undefined}
        className="rush-control rush-field-lead cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      >
        <IconChevronDown aria-hidden="true" />
      </Primitive.Trigger>
    </Primitive.InputGroup>
  );
}

export function ComboboxContent({
  className,
  sideOffset = 3,
  align = "start",
  side = "bottom",
  size = "default",
  ...props
}: Primitive.Popup.Props &
  Pick<Primitive.Positioner.Props, "sideOffset" | "align" | "side"> & {
    /** `sm` sets options 36px tall, to match a small input. Touch keeps 44px. */
    size?: "sm" | "default";
  }) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        className="isolate z-50"
        side={side}
        align={align}
        sideOffset={sideOffset}
      >
        <Primitive.Popup
          data-slot="combobox-content"
          data-size={size}
          className={cn(
            "max-h-(--available-height) w-(--anchor-width) min-w-36 overflow-auto overscroll-contain rush-panel rounded-rush-xl bg-rush-popover p-(--rush-gap) font-rush text-rush-ink shadow-(--rush-shadow) rush-overlay data-starting-style:opacity-0 data-ending-style:opacity-0",
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}

export function ComboboxItem({ className, children, ...props }: Primitive.Item.Props) {
  return (
    <Primitive.Item
      data-slot="combobox-item"
      className={cn(
        "rush-option font-medium select-none data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="rush-option-body justify-between">{children}</span>
      <span aria-hidden="true" className="rush-option-lead">
        <CheckMark etched width="20" height="20" />
      </span>
    </Primitive.Item>
  );
}
export function ComboboxEmpty({ className, ...props }: Primitive.Empty.Props) {
  return (
    <Primitive.Empty
      data-slot="combobox-empty"
      className={cn("px-3.5 py-3 text-rush-secondary empty:hidden", className)}
      {...props}
    />
  );
}
