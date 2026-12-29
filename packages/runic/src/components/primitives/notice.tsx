import { IconAlertCircle, IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../classes.js";

const noticeVariants = cva(
  "flex items-start gap-3 runic-panel rounded-runic px-4 py-3 font-runic text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      /**
       * `tip` for guidance, `warning` for a risk, `error` for a problem to fix and
       * `empty` for a section with nothing in it yet. Tips, warnings and errors draw
       * an icon, so their meaning never rests on colour.
       */
      variant: {
        tip: "border border-dashed border-runic-secondary/40 text-runic-ink [&>svg]:text-runic-secondary",
        warning:
          "border border-runic-warning/30 bg-runic-warning/10 text-[color-mix(in_oklab,var(--runic-warning),var(--runic-ink)_30%)]",
        error:
          "border border-runic-destructive/30 bg-runic-destructive/10 text-[color-mix(in_oklab,var(--runic-destructive),var(--runic-ink)_30%)]",
        empty:
          "flex-col items-center justify-center border border-dashed border-runic-secondary/40 px-6 py-10 text-center text-runic-secondary",
      },
    },
    defaultVariants: { variant: "tip" },
  },
);

const ICONS = { tip: IconInfoCircle, warning: IconAlertTriangle, error: IconAlertCircle };

type NoticeProps = ComponentProps<"div"> &
  VariantProps<typeof noticeVariants> & {
    /** On the right: a link or button that resolves the notice. */
    action?: ReactNode;
  };

/**
 * A tip, warning, error, or empty state in the page. Errors take
 * `role="alert"`; a tip or warning that appears after an action takes `role="status"`.
 */
export function Notice({ variant = "tip", action, className, children, ...props }: NoticeProps) {
  const Icon = variant === "empty" ? null : ICONS[variant ?? "tip"];
  return (
    <div data-slot="notice" className={cn(noticeVariants({ variant }), className)} {...props}>
      {Icon && <Icon aria-hidden />}
      <div className="min-w-0 flex-1">{children}</div>
      {action && <div className="shrink-0 self-center">{action}</div>}
    </div>
  );
}
