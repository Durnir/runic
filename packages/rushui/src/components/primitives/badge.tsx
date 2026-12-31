"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../classes.js";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-rush-button border border-transparent px-2 py-0.5 font-rush text-xs font-medium rush-control [&>svg]:size-3",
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
        success:
          "bg-rush-success/10 text-[color-mix(in_oklab,var(--rush-success),var(--rush-ink)_30%)]",
        warning:
          "bg-rush-warning/10 text-[color-mix(in_oklab,var(--rush-warning),var(--rush-ink)_30%)]",
        secondary: "bg-rush-muted text-rush-ink",
        destructive:
          "bg-rush-destructive/10 text-[color-mix(in_oklab,var(--rush-destructive),var(--rush-ink)_30%)]",
        outline: "border-rush-border text-rush-ink",
        ghost: "text-rush-secondary",
        link: "text-rush-signal underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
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
