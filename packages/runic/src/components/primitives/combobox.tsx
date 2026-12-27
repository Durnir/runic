"use client";

import { Combobox as Primitive } from "@base-ui/react/combobox";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "../../classes.js";
import { textField } from "../../field.js";
import { RuneCheck } from "./marks.js";

export const Combobox = Primitive.Root;
export const ComboboxList = Primitive.List;
export const ComboboxGroup = Primitive.Group;
export const ComboboxGroupLabel = Primitive.GroupLabel;
export const ComboboxValue = Primitive.Value;
export function ComboboxClear({ className, ...props }: Primitive.Clear.Props) {
  return <Primitive.Clear className={cn("runic-control", className)} {...props} />;
}

export function ComboboxInput({
  className,
  triggerLabel = "Show options",
  ...props
}: Primitive.Input.Props & { triggerLabel?: string }) {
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
        "flex cursor-default items-center justify-between gap-2 rounded-runic-md px-1.5 py-1 runic-row select-none pointer-coarse:min-h-11 data-highlighted:bg-runic-hover data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <Primitive.ItemIndicator>
        <RuneCheck className="size-4" />
      </Primitive.ItemIndicator>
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
