"use client";

// Adapted from shadcn/ui's Base UI Button. See NOTICE.
import { Button as Primitive } from "@base-ui/react/button";
import { IconX } from "@tabler/icons-react";
import type { VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { buttonVariants } from "../../button-variants.js";
import { cn } from "../../classes.js";

export type ButtonProps = Omit<Primitive.Props, "className"> &
  VariantProps<typeof buttonVariants> & {
    className?: string;
    /**
     * An icon for a second tile inside the button, which shows what the button
     * does. With one, a `primary` button is a pale tile with the icon on the lead
     * colour. `destructive` has a cross unless you pass another icon, or `null`
     * for a single tile. Decorative: the label still names the action.
     */
    lead?: ReactNode;
  };

export function Button({ variant, size, lead, className, children, ...props }: ButtonProps) {
  const kind = variant ?? "primary";
  const mark = lead === undefined && kind === "destructive" ? <IconX /> : lead;
  const square = size?.startsWith("icon");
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
