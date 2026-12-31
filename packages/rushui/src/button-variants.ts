import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-rush-button border border-transparent bg-clip-padding font-rush text-sm font-semibold whitespace-nowrap select-none touch-manipulation",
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
          "bg-rush-primary text-rush-foreground enabled:not-data-disabled:hover:bg-rush-primary/90",
        outline:
          "border-rush-border bg-rush-surface text-rush-ink enabled:not-data-disabled:hover:bg-rush-muted aria-expanded:bg-rush-muted",
        secondary: "bg-rush-muted text-rush-ink enabled:not-data-disabled:hover:bg-rush-hover",
        ghost:
          "text-rush-ink enabled:not-data-disabled:hover:bg-rush-muted aria-expanded:bg-rush-muted",
        destructive:
          "bg-rush-destructive/10 text-[color-mix(in_oklab,var(--rush-destructive),var(--rush-ink)_30%)] enabled:not-data-disabled:hover:bg-rush-destructive/20",
        link: "text-rush-signal underline-offset-4 enabled:not-data-disabled:hover:underline",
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
