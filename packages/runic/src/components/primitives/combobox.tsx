"use client";

import { Combobox as Primitive } from "@base-ui/react/combobox";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";

export const Combobox = Primitive.Root;
export const ComboboxList = Primitive.List;
export function ComboboxGroup(props: Primitive.Group.Props) {
  return <Primitive.Group data-slot="combobox-group" {...props} />;
}
/** A group's name, set in small mono capitals like a Select group label. */
export function ComboboxGroupLabel({ className, ...props }: Primitive.GroupLabel.Props) {
  return (
    <Primitive.GroupLabel
      data-slot="combobox-group-label"
      className={cn(
        "px-2.5 pt-2 pb-1 font-runic-mono text-[0.6875rem] font-medium tracking-[0.08em] text-runic-secondary uppercase",
        className,
      )}
      {...props}
    />
  );
}
export const ComboboxValue = Primitive.Value;
export function ComboboxClear({ className, ...props }: Primitive.Clear.Props) {
  return <Primitive.Clear className={cn("runic-control", className)} {...props} />;
}

export function ComboboxInput({
  className,
  triggerLabel = "Show options",
  ...props
}: Primitive.Input.Props & {
  /** The accessible name of the button that opens the list. */
  triggerLabel?: string;
}) {
  return (
    <Primitive.InputGroup className="relative flex w-full items-center">
      <Primitive.Input
        data-slot="combobox-input"
        className={cn(textField, "pe-9 pointer-coarse:pe-12", className)}
        {...props}
      />
      <Primitive.Trigger
        aria-label={triggerLabel}
        className="runic-control absolute end-0 inline-flex size-8 cursor-pointer items-center justify-center rounded-runic text-runic-secondary pointer-coarse:size-11 disabled:cursor-not-allowed"
      >
        <IconChevronDown aria-hidden="true" className="size-4" />
      </Primitive.Trigger>
    </Primitive.InputGroup>
  );
}

export function ComboboxContent({
  className,
  sideOffset = 4,
  align = "start",
  side = "bottom",
  ...props
}: Primitive.Popup.Props & Pick<Primitive.Positioner.Props, "sideOffset" | "align" | "side">) {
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
          className={cn(
            "max-h-(--available-height) w-(--anchor-width) min-w-36 overflow-auto overscroll-contain runic-panel rounded-runic-xl bg-runic-popover p-1 font-runic text-sm text-runic-ink shadow-(--runic-shadow) ring-1 ring-runic-border runic-overlay data-starting-style:opacity-0 data-ending-style:opacity-0",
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
        "flex cursor-default items-center justify-between gap-2 rounded-runic-md py-1 pr-2 pl-2.5 runic-row select-none pointer-coarse:min-h-11 data-highlighted:bg-runic-hover data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </Primitive.Item>
  );
}
export function ComboboxEmpty({ className, ...props }: Primitive.Empty.Props) {
  return (
    <Primitive.Empty
      data-slot="combobox-empty"
      className={cn("p-2 text-runic-secondary empty:hidden", className)}
      {...props}
    />
  );
}
