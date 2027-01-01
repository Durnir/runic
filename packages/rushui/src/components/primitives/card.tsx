import type { ComponentProps } from "react";
import { cn } from "../../classes.js";

/**
 * A flat tile that groups related content. It has no padding of its own: add
 * `p-4`, or split the card into `CardSection`s.
 */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex min-w-0 flex-col rush-card rounded-rush font-rush text-rush-ink",
        className,
      )}
      {...props}
    />
  );
}

/**
 * One part of a card, such as its heading, details or actions. Each section is
 * its own tile, one tile gap from the next, so a card needs no dividing lines.
 */
export function CardSection({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-section"
      className={cn("min-w-0 rush-card-section rounded-rush p-4", className)}
      {...props}
    />
  );
}
