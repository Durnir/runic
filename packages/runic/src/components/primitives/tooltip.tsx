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
      className={cn("runic-control", className)}
      {...props}
      aria-describedby={[props["aria-describedby"], id].filter(Boolean).join(" ") || undefined}
    />
  );
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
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
            "z-50 inline-flex font-runic w-fit max-w-xs origin-(--transform-origin) runic-overlay data-starting-style:opacity-0 data-ending-style:opacity-0 items-center gap-1.5 runic-panel rounded-runic-xl rounded-tl-[4px] bg-runic-ink px-3 py-1.5 text-xs text-runic-background has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm",
            className,
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-runic-ink fill-runic-ink data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
