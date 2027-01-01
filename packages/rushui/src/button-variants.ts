import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center rounded-rush-button font-rush font-bold whitespace-nowrap select-none touch-manipulation",
    "pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-5",
  ],
  {
    variants: {
      /**
       * The button’s weight: `primary` for the main action, `secondary` for other
       * actions, `outline` where a plain tile would not show, `ghost` for quiet
       * ones, `link` for an action in text and `destructive` for one that deletes
       * or cancels.
       */
      variant: {
        primary:
          "bg-rush-primary text-rush-foreground enabled:not-data-disabled:hover:bg-rush-primary/88",
        outline:
          "bg-transparent text-rush-ink inset-ring-2 inset-ring-rush-input enabled:not-data-disabled:hover:bg-rush-muted aria-expanded:bg-rush-muted",
        secondary:
          "bg-rush-muted text-rush-ink enabled:not-data-disabled:hover:bg-rush-hover aria-expanded:bg-rush-hover",
        ghost:
          "text-rush-ink enabled:not-data-disabled:hover:bg-rush-muted aria-expanded:bg-rush-muted",
        destructive:
          "bg-rush-muted text-rush-destructive enabled:not-data-disabled:hover:bg-rush-hover",
        link: "text-rush-signal underline-offset-4 enabled:not-data-disabled:hover:underline",
      },
      /**
       * The height and padding: 28px for `xs`, 36px for `sm`, 48px for `md` and
       * 56px for `lg`. `icon`, `icon-sm` and `icon-xs` make a square button
       * for a single icon: give it an `aria-label`. Coarse pointers always get a 44px target.
       */
      size: {
        icon: "size-12",
        "icon-sm": "size-9 [&_svg]:size-4.5 pointer-coarse:size-11",
        "icon-xs": "size-7 [&_svg]:size-4 pointer-coarse:size-11",
        xs: "min-h-7 gap-1 px-2.5 text-xs [&_svg]:size-4",
        sm: "min-h-9 gap-1.5 px-3.5 text-sm [&_svg]:size-4.5",
        md: "min-h-12 gap-2 px-4.5 text-[0.9375rem]",
        lg: "min-h-14 gap-2 px-5.5 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
