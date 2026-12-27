"use client";

import { Collapsible as Primitive } from "@base-ui/react/collapsible";
import { cn } from "../../classes.js";

export function Collapsible({ className, ...props }: Primitive.Root.Props) {
  return (
    <Primitive.Root
      data-slot="collapsible"
      className={cn("font-runic text-sm text-runic-ink", className)}
      {...props}
    />
  );
}

export function CollapsibleTrigger({ className, ...props }: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      data-slot="collapsible-trigger"
      className={cn(
        "inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-runic-button px-2.5 font-medium runic-control pointer-coarse:min-h-11 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function CollapsibleContent({ className, children, ...props }: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      data-slot="collapsible-content"
      className={cn("overflow-hidden runic-disclosure", className)}
      {...props}
    >
      <div className="min-h-0">{children}</div>
    </Primitive.Panel>
  );
}
