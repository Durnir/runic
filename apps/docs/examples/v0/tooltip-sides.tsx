"use client";

import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@durnir/rushui";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [zoom, setZoom] = useState(10);
  const controls = [
    { label: "Zoom in", icon: IconPlus, step: 1 },
    { label: "Zoom out", icon: IconMinus, step: -1 },
  ];
  return (
    <div className="flex w-full max-w-xs items-center justify-between gap-4">
      <p aria-live="polite" className="text-sm">
        Map of the Hardangerfjord, zoom {zoom}
      </p>
      <TooltipProvider>
        <div className="grid gap-1">
          {controls.map(({ label, icon: Icon, step }) => (
            <Tooltip key={label}>
              <TooltipTrigger
                render={
                  <Button
                    variant="secondary"
                    size="icon"
                    aria-label={label}
                    onClick={() => setZoom(Math.min(14, Math.max(6, zoom + step)))}
                  />
                }
              >
                <Icon aria-hidden="true" />
              </TooltipTrigger>
              {/* Controls on the right edge show their hints to the left. */}
              <TooltipContent side="left">{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
}
