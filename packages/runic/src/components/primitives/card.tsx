import type { ComponentProps } from "react";
import { cn } from "../../classes.js";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex min-w-0 flex-col runic-panel rounded-runic border border-runic-border bg-runic-surface font-runic text-runic-ink",
        className,
      )}
      {...props}
    />
  );
}
