import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-runic-button border border-transparent bg-clip-padding font-runic text-sm font-semibold whitespace-nowrap select-none touch-manipulation",
    "pointer-coarse:min-h-11 disabled:cursor-not-allowed disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",
  ],
  {
    variants: {
      variant: {
        primary: "bg-runic-primary text-runic-foreground enabled:hover:bg-runic-primary/90",
        outline:
          "border-runic-border bg-runic-surface text-runic-ink enabled:hover:bg-runic-muted aria-expanded:bg-runic-muted",
        secondary: "bg-runic-muted text-runic-ink enabled:hover:bg-runic-hover",
        ghost: "text-runic-ink enabled:hover:bg-runic-muted aria-expanded:bg-runic-muted",
        destructive:
          "bg-runic-destructive/10 text-[color-mix(in_oklab,var(--runic-destructive),var(--runic-ink)_30%)] enabled:hover:bg-runic-destructive/20",
        link: "text-runic-signal underline-offset-4 enabled:hover:underline",
      },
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
