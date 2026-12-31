import type { ComponentProps } from "react";
import { cn } from "../../classes.js";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex min-w-0 flex-col rush-panel rounded-rush border border-rush-border bg-rush-surface font-rush text-rush-ink",
        className,
      )}
      {...props}
    />
  );
}
