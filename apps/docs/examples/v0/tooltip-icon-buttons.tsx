"use client";

import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@durnir/rushui";
import { IconArrowsExchange, IconCalendarPlus, IconPrinter } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [route, setRoute] = useState(["Bergen", "Oslo"]);
  const [status, setStatus] = useState("");
  const actions = [
    {
      label: "Swap stations",
      icon: IconArrowsExchange,
      run: () => setRoute(([a, b]) => [b, a]),
    },
    {
      label: "Add to calendar",
      icon: IconCalendarPlus,
      run: () => setStatus("Added to your calendar."),
    },
    { label: "Print tickets", icon: IconPrinter, run: () => setStatus("Sent to your printer.") },
  ];
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex items-center gap-4">
        <strong>
          {route[0]} to {route[1]}
        </strong>
        {/* One provider shares the delay: once a tooltip shows, the next one opens at once. */}
        <TooltipProvider delay={300}>
          <div className="flex gap-1">
            {actions.map(({ label, icon: Icon, run }) => (
              <Tooltip key={label}>
                <TooltipTrigger
                  render={
                    <Button variant="secondary" size="icon" aria-label={label} onClick={run} />
                  }
                >
                  <Icon aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent>{label}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </div>
      <p role="status" className="text-sm text-rush-secondary">
        {status}
      </p>
    </div>
  );
}
