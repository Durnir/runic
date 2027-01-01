"use client";

import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@durnir/rushui";
import { IconArrowsExchange, IconCalendarPlus, IconPrinter } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [pair, setPair] = useState(["Maja", "Theo"]);
  const [status, setStatus] = useState("");
  const actions = [
    {
      label: "Swap shifts",
      icon: IconArrowsExchange,
      run: () => setPair(([a, b]) => [b, a]),
    },
    {
      label: "Add to calendar",
      icon: IconCalendarPlus,
      run: () => setStatus("Added to your calendar."),
    },
    { label: "Print schedule", icon: IconPrinter, run: () => setStatus("Sent to your printer.") },
  ];
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex items-center gap-4">
        <strong>
          {pair[0]} opens, {pair[1]} closes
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
