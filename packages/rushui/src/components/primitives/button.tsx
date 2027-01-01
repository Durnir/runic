"use client";

// Adapted from shadcn/ui's Base UI Button. See NOTICE.
import { Button as Primitive } from "@base-ui/react/button";
import { IconArrowRight, IconX } from "@tabler/icons-react";
import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { buttonVariants } from "../../button-variants.js";
import { cn } from "../../classes.js";

export type ButtonProps = Omit<Primitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    /**
     * The icon in the button’s second tile, which shows what the button does.
     * `primary` defaults to an arrow and `destructive` to a cross. Pass another
     * icon to replace it, or `null` for a single tile. Decorative: the label
     * still names the action.
     */
    lead?: ReactNode;
  };

const LEADS = { primary: IconArrowRight, destructive: IconX };

export function Button({ variant, size, lead, className, children, ...props }: ButtonProps) {
  const kind = variant ?? "primary";
  const Mark = kind in LEADS ? LEADS[kind as keyof typeof LEADS] : null;
  const mark = lead === undefined ? Mark && <Mark /> : lead;
  const square = size === "icon" || size === "icon-sm";
  const tiled = !square && kind !== "link" && children != null && mark != null && mark !== false;
  return (
    <Primitive
      data-slot="button"
      data-rush-variant={kind}
      data-size={size ?? "md"}
      data-lead={tiled ? "" : undefined}
      className={cn(
        "rush-control rush-button",
        buttonVariants({ variant, size }),
        // The two tiles paint themselves, so the gap between them stays clear.
        tiled &&
          "items-stretch justify-stretch gap-0 bg-transparent px-0 text-rush-ink inset-ring-0 enabled:not-data-disabled:hover:bg-transparent aria-expanded:bg-transparent",
        tiled && kind === "primary" && "text-rush-foreground",
        className,
      )}
      {...props}
    >
      {tiled ? (
        <>
          <span data-slot="button-label">{children}</span>
          <span data-slot="button-lead" aria-hidden="true">
            {mark}
          </span>
        </>
      ) : (
        children
      )}
    </Primitive>
  );
}
