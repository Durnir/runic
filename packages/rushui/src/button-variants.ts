import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center rounded-rush-button font-rush font-bold whitespace-nowrap select-none touch-manipulation",
    "disabled:cursor-not-allowed disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-(--rush-icon-size)",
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
          "bg-rush-primary text-rush-foreground enabled:not-data-disabled:hover:bg-(--rush-primary-hover)",
        outline:
          "bg-transparent text-rush-ink inset-ring-2 inset-ring-rush-input enabled:not-data-disabled:hover:bg-rush-muted aria-expanded:bg-rush-muted",
        secondary:
          "bg-rush-muted text-rush-ink enabled:not-data-disabled:hover:bg-rush-hover aria-expanded:bg-rush-hover",
        ghost:
          "text-rush-ink enabled:not-data-disabled:hover:bg-rush-muted aria-expanded:bg-rush-muted",
        // Ink in the red keeps the label at 4.5:1 on a hovered tile inside a panel.
        destructive:
          "bg-rush-muted text-[color-mix(in_oklab,var(--rush-destructive),var(--rush-ink)_40%)] enabled:not-data-disabled:hover:bg-rush-hover",
        link: "text-rush-signal underline-offset-4 enabled:not-data-disabled:hover:underline",
      },
      /**
       * The height and padding: 28px for `xs`, 36px for `sm`, 44px for `md` and
       * 52px for `lg`. Under a compact density, `md` is 36px and `lg` 44px.
       * `icon`, `icon-sm` and `icon-xs` make a square button for a single icon:
       * give it an `aria-label`. Coarse pointers always get a target of at least 44px.
       */
      size: {
        icon: "size-(--rush-control-height)",
        "icon-sm": "size-9 [&_svg]:size-4.5 pointer-coarse:size-11",
        "icon-xs": "size-7 [&_svg]:size-4 pointer-coarse:size-11",
        xs: "min-h-7 pointer-coarse:min-h-11 gap-1 px-2.5 text-xs [&_svg]:size-4",
        sm: "min-h-9 pointer-coarse:min-h-11 gap-1.5 px-3.5 text-sm [&_svg]:size-4.5",
        md: "min-h-(--rush-control-height) gap-2 px-[calc(var(--rush-control-x)+0.125rem)] text-(length:--rush-control-text)",
        lg: "min-h-[calc(var(--rush-control-height)+0.5rem)] gap-2 px-5.5 text-base [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
