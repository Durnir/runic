"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { createContext, useContext, useId } from "react";
import { cn } from "../../classes.js";

const TooltipId = createContext<string | undefined>(undefined);

function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />;
}

function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  const id = useId();
  return (
    <TooltipId value={id}>
      <TooltipPrimitive.Root {...props} />
    </TooltipId>
  );
}

function TooltipTrigger({ className, ...props }: TooltipPrimitive.Trigger.Props) {
  const id = useContext(TooltipId);
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      className={cn("rush-control", className)}
      {...props}
      aria-describedby={[props["aria-describedby"], id].filter(Boolean).join(" ") || undefined}
    />
  );
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 6,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  const id = useContext(TooltipId);
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          role="tooltip"
          id={id}
          data-slot="tooltip-content"
          className={cn(
            "z-50 inline-flex font-rush w-fit max-w-xs origin-(--transform-origin) rush-overlay data-starting-style:opacity-0 data-ending-style:opacity-0 items-center gap-1.5 rush-panel rounded-rush-xl bg-rush-ink px-3 py-1.5 text-xs text-rush-background has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50",
            className,
          )}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
