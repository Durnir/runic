import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-runic-button border border-transparent bg-clip-padding font-runic text-sm font-semibold whitespace-nowrap select-none touch-manipulation",
    "pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",
  ],
  {
    variants: {
      /**
       * The button’s weight: `primary` for the main action, `outline` or `secondary`
       * for other actions, `ghost` for quiet ones, `link` for an action in text and
       * `destructive` for one that deletes or cancels.
       */
      variant: {
        primary:
          "bg-runic-primary text-runic-foreground enabled:not-data-disabled:hover:bg-runic-primary/90",
        outline:
          "border-runic-border bg-runic-surface text-runic-ink enabled:not-data-disabled:hover:bg-runic-muted aria-expanded:bg-runic-muted",
        secondary: "bg-runic-muted text-runic-ink enabled:not-data-disabled:hover:bg-runic-hover",
        ghost:
          "text-runic-ink enabled:not-data-disabled:hover:bg-runic-muted aria-expanded:bg-runic-muted",
        destructive:
          "bg-runic-destructive/10 text-[color-mix(in_oklab,var(--runic-destructive),var(--runic-ink)_30%)] enabled:not-data-disabled:hover:bg-runic-destructive/20",
        link: "text-runic-signal underline-offset-4 enabled:not-data-disabled:hover:underline",
      },
      /**
       * The height and padding. `icon` and `icon-sm` make a square button for a
       * single icon: give it an `aria-label`. Coarse pointers always get a 44px target.
       */
      size: {
        icon: "size-8 pointer-coarse:size-11",
        "icon-sm": "size-7 pointer-coarse:size-11",
        xs: "min-h-6 gap-1 px-2.5 text-xs",
        sm: "min-h-7 gap-1 px-3 text-[0.8rem]",
        md: "min-h-8 gap-1.5 px-3.5",
        lg: "min-h-9 gap-1.5 px-3.5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
