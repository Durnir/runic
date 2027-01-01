import type * as React from "react";
import { cn } from "../../classes.js";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("rush-skeleton rounded-rush-md", className)}
      {...props}
    />
  );
}

export { Skeleton };
