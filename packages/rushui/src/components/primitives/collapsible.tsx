"use client";

import { Collapsible as Primitive } from "@base-ui/react/collapsible";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "../../classes.js";
import { Button } from "./button.js";

export function Collapsible({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="collapsible"
      className={cn("font-rush text-sm text-rush-ink", className)}
      {...props}
    />
  );
}

/** A small grey button with a chevron in its lead. Pass `render` to use another control. */
export function CollapsibleTrigger({ ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="collapsible-trigger"
      render={<Button variant="secondary" size="sm" lead={<IconChevronDown />} />}
      {...props}
    />
  );
}

export function CollapsibleContent({ className, children, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      data-slot="collapsible-content"
      className={cn("overflow-hidden rush-disclosure", className)}
      {...props}
    >
      <div className="min-h-0">{children}</div>
    </Primitive.Panel>
  );
}
