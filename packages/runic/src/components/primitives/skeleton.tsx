import type * as React from "react";
import { cn } from "../../classes.js";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("motion-safe:animate-pulse rounded-runic-md bg-runic-muted", className)}
      {...props}
    />
  );
}

export { Skeleton };
