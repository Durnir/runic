"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { IconChevronRight } from "@tabler/icons-react";
import type * as React from "react";
import { cn } from "../../classes.js";
import { useMergedRef, useStrokeGlide } from "./glide.js";

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({ ...props }: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger({ className, ...props }: MenuPrimitive.Trigger.Props) {
  return (
    <MenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      className={cn("runic-control", className)}
      {...props}
    />
  );
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  className,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto runic-panel rounded-runic-xl font-runic bg-runic-popover p-1 text-runic-ink ring-1 ring-runic-border shadow-(--runic-shadow) runic-overlay data-starting-style:opacity-0 data-ending-style:opacity-0 outline-none data-closed:overflow-hidden",
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  /** Indents the text to line up with items that have a leading icon. */
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 font-runic-mono text-[0.6875rem] font-medium tracking-[0.08em] text-runic-secondary uppercase data-inset:pl-7",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  /** Indents the text to line up with items that have a leading icon. */
  inset?: boolean;
  /** `destructive` sets the item in the destructive colour, for an action that deletes or cancels. */
  variant?: "default" | "destructive";
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/dropdown-menu-item relative flex cursor-default pointer-coarse:min-h-11 items-center gap-1.5 rounded-runic-md px-1.5 py-1 text-sm runic-row select-none data-highlighted:bg-runic-hover focus:bg-runic-hover focus:text-runic-ink not-data-[variant=destructive]:focus:**:text-runic-ink data-inset:pl-7 data-[variant=destructive]:text-[color-mix(in_oklab,var(--runic-destructive),var(--runic-ink)_30%)] data-[variant=destructive]:focus:bg-runic-destructive/10 data-[variant=destructive]:focus:text-[color-mix(in_oklab,var(--runic-destructive),var(--runic-ink)_30%)] runic-dark:data-[variant=destructive]:focus:bg-runic-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-[color-mix(in_oklab,var(--runic-destructive),var(--runic-ink)_30%)]",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  /** Indents the text to line up with items that have a leading icon. */
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex cursor-default pointer-coarse:min-h-11 items-center gap-1.5 rounded-runic-md px-1.5 py-1 text-sm runic-row select-none data-highlighted:bg-runic-hover focus:bg-runic-hover focus:text-runic-ink not-data-[variant=destructive]:focus:**:text-runic-ink data-inset:pl-7 data-popup-open:bg-runic-hover data-popup-open:text-runic-ink data-open:bg-runic-hover data-open:text-runic-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <IconChevronRight aria-hidden="true" className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -3,
  side = "right",
  sideOffset = 0,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "w-auto min-w-[96px] runic-panel rounded-runic-xl font-runic bg-runic-popover p-1 text-runic-ink ring-1 ring-runic-border shadow-(--runic-shadow) runic-overlay data-starting-style:opacity-0 data-ending-style:opacity-0",
        className,
      )}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

/** A menu item that turns an option on or off. Each checked item carries the leading accent stroke. */
function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  /** Indents the text to line up with items that have a leading icon. */
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default pointer-coarse:min-h-11 items-center gap-1.5 rounded-runic-md py-1 pr-2 pl-2.5 text-sm runic-row select-none data-highlighted:bg-runic-hover focus:bg-runic-hover focus:text-runic-ink focus:**:text-runic-ink data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({ ref, ...props }: MenuPrimitive.RadioGroup.Props) {
  const glide = useMergedRef(ref, useStrokeGlide());
  return <MenuPrimitive.RadioGroup ref={glide} data-slot="dropdown-menu-radio-group" {...props} />;
}

/** One part of a segmented tray of radio items (put them in a `DropdownMenuRadioGroup` with the tray's classes); no check mark. The checked segment shows the accent stroke under its label. */
function DropdownMenuSegmentItem({ className, ...props }: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-segment-item"
      className={cn(
        "relative flex h-7 flex-1 cursor-default pointer-coarse:min-h-11 items-center justify-center rounded-runic-button px-2 text-[13px] text-runic-secondary runic-row select-none data-checked:bg-runic-background data-checked:text-runic-ink data-checked:ring-1 data-checked:ring-runic-border data-highlighted:text-runic-ink data-highlighted:not-data-checked:bg-runic-hover data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

/** One choice of a `DropdownMenuRadioGroup`. The checked item carries the leading accent stroke, which travels when the choice changes. */
function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  /** Indents the text to line up with items that have a leading icon. */
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default pointer-coarse:min-h-11 items-center gap-1.5 rounded-runic-md py-1 pr-2 pl-2.5 text-sm runic-row select-none data-highlighted:bg-runic-hover focus:bg-runic-hover focus:text-runic-ink focus:**:text-runic-ink data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-runic-border", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-runic-secondary group-focus/dropdown-menu-item:text-runic-ink",
        className,
      )}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSegmentItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
