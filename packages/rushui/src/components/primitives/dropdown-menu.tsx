"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { IconChevronRight } from "@tabler/icons-react";
import * as React from "react";
import { cn } from "../../classes.js";
import { TILE_MARK, useMergedRef, useStrokeGlide } from "./glide.js";
import { TileMark } from "./marks.js";
import { growing, type ListDensity, list, OptionLead, option, optionLabel } from "./option.js";

const MENU_CHOICES =
  '[data-slot="dropdown-menu-radio-item"], [data-slot="dropdown-menu-segment-item"]';

/** A submenu takes the density of the menu it opens from. */
const Density = React.createContext<ListDensity["density"]>(undefined);

type Inset = {
  /** Indents the text to line up with items that have a leading icon. */
  inset?: boolean;
};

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
      className={cn("rush-control", className)}
      {...props}
    />
  );
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 3,
  density,
  className,
  children,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> &
  ListDensity) {
  const inherited = React.useContext(Density);
  const look = density ?? inherited;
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
          data-rush-density={look}
          className={cn(
            "rush-options z-50 outline-none data-closed:overflow-hidden",
            list,
            growing,
            className,
          )}
          {...props}
        >
          <Density value={look}>{children}</Density>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuLabel({ className, inset, ...props }: MenuPrimitive.GroupLabel.Props & Inset) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset || undefined}
      className={cn(optionLabel, className)}
      {...props}
    />
  );
}

function DropdownMenuItem({
  className,
  children,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props &
  Inset & {
    /** `destructive` sets the item in the destructive colour, for an action that deletes or cancels. */
    variant?: "default" | "destructive";
  }) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={cn(option, className)}
      {...props}
    >
      <span className="rush-option-body">{children}</span>
    </MenuPrimitive.Item>
  );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

/** An item that opens a submenu. Its lead tile holds the arrow and fills while the submenu is open. */
function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & Inset) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset || undefined}
      className={cn(option, className)}
      {...props}
    >
      <span className="rush-option-body">{children}</span>
      <span aria-hidden="true" className="rush-option-lead">
        <IconChevronRight className="rtl:rotate-180" />
      </span>
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -3,
  side = "inline-end",
  sideOffset = 6,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn("min-w-36", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

/** A menu item that turns an option on or off. Its lead tile fills and draws a check when it is on. */
function DropdownMenuCheckboxItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & Inset) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset || undefined}
      className={cn(option, className)}
      {...props}
    >
      <span className="rush-option-body">{children}</span>
      <OptionLead />
    </MenuPrimitive.CheckboxItem>
  );
}

/** Holds one choice. Put `DropdownMenuRadioItem`s in it for a list, or `DropdownMenuSegmentItem`s for a row. */
function DropdownMenuRadioGroup({ ref, ...props }: MenuPrimitive.RadioGroup.Props) {
  const glide = useMergedRef(ref, useStrokeGlide(MENU_CHOICES, { mark: TILE_MARK }));
  return <MenuPrimitive.RadioGroup ref={glide} data-slot="dropdown-menu-radio-group" {...props} />;
}

/** One choice of a `DropdownMenuRadioGroup`, as a tile in a row. It fills with the lead when chosen. */
function DropdownMenuSegmentItem({ className, children, ...props }: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-segment-item"
      className={cn(
        "rush-control rush-tile relative flex min-h-(--rush-option-height) flex-1 cursor-default items-center justify-center rounded-rush-button px-(--rush-option-x) text-(length:--rush-control-text) font-semibold whitespace-nowrap text-rush-ink select-none data-checked:text-rush-on-lead data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <TileMark />
      <span className="rush-tile-label">{children}</span>
    </MenuPrimitive.RadioItem>
  );
}

/** One choice of a `DropdownMenuRadioGroup`. Its lead tile shows a dot, and the fill travels when the choice changes. */
function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & Inset) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset || undefined}
      className={cn(option, className)}
      {...props}
    >
      <span className="rush-option-body">{children}</span>
      <OptionLead>
        <span className="rush-radio-dot" />
      </OptionLead>
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("my-1 h-px bg-rush-border", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("rush-shortcut", className)}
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
