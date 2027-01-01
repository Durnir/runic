"use client";

import { Button, useToast } from "@durnir/rushui";

const toasts = [
  { label: "Plain", title: "Table 4 moved to the window" },
  { label: "Info", type: "info", title: "The kitchen closes at 20:00" },
  { label: "Success", type: "success", title: "Friday’s shifts sent to everyone" },
  {
    label: "Warning",
    type: "warning",
    title: "Almond croissants are running low",
    description: "There are 8 left for today.",
  },
  {
    label: "Error",
    type: "error",
    title: "The order didn’t reach the kitchen",
    description: "Check the printer, then send it again.",
    priority: "high",
  },
] as const;

export default function Example() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {toasts.map(({ label, ...options }) => (
        <Button key={label} variant="secondary" onClick={() => toast.add(options)}>
          {label}
        </Button>
      ))}
    </div>
  );
}
