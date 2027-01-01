"use client";

import { Button, useToast } from "@durnir/rushui";

export default function Example() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.add({
          type: "success",
          title: "Order placed",
          description: "Collect it from the bar at 09:15.",
        })
      }
    >
      Place order
    </Button>
  );
}
