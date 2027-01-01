"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { IconAlertTriangle, IconCheck, IconX } from "@tabler/icons-react";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "../../classes.js";

const badgeVariants = cva(
  "rush-control rush-badge inline-flex min-h-6 w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-rush-button px-2 py-0.5 font-rush text-xs font-semibold [&>svg]:size-3.5 has-[>[data-slot=badge-lead]]:ps-0.5",
  {
    variants: {
      /**
       * `default` for a strong label, `secondary` and `outline` for neutral ones,
       * `success`, `warning` and `destructive` for status, `ghost` for quiet text and
       * `link` for a badge that navigates. A status badge still needs a word that
       * names the status.
       */
      variant: {
        default: "bg-rush-primary text-rush-foreground",
        success: "bg-rush-ink/10 text-rush-ink",
        warning: "bg-rush-ink/10 text-rush-ink",
        secondary: "bg-rush-ink/10 text-rush-ink",
        destructive: "bg-rush-ink/10 text-rush-ink",
        outline: "text-rush-ink inset-ring inset-ring-rush-ink/40",
        ghost: "text-rush-secondary",
        link: "text-rush-signal underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const LEADS = { success: IconCheck, warning: IconAlertTriangle, destructive: IconX };

type BadgeProps = useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /**
     * The icon in the small tile at the start of the badge. `success` defaults to
     * a check, `warning` to a triangle and `destructive` to a cross. Pass another
     * icon to replace it, or `null` for none. Decorative: the text still names
     * the status.
     */
    lead?: ReactNode;
  };

function Badge({ className, variant = "default", lead, children, render, ...props }: BadgeProps) {
  const Mark = variant && variant in LEADS ? LEADS[variant as keyof typeof LEADS] : null;
  const mark = lead === undefined ? Mark && <Mark stroke={2.5} /> : lead;
  const tiled = children != null && mark != null && mark !== false;
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
        children: tiled ? (
          <>
            <span data-slot="badge-lead" className="rush-badge-lead" aria-hidden="true">
              {mark}
            </span>
            {children}
          </>
        ) : (
          children
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
