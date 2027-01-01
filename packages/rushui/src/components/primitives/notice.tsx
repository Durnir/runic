import { IconAlertCircle, IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../classes.js";

const noticeVariants = cva(
  "flex items-start gap-3 rush-panel rounded-rush px-4 py-3 font-rush text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      /**
       * `tip` for guidance, `warning` for a risk, `error` for a problem to fix and
       * `empty` for a section with nothing in it yet. Tips, warnings and errors draw
       * an icon, so their meaning never rests on colour.
       */
      variant: {
        tip: "border border-dashed border-rush-secondary/40 text-rush-ink [&>svg]:text-rush-secondary",
        warning:
          "border border-rush-warning/30 bg-rush-warning/10 text-[color-mix(in_oklab,var(--rush-warning),var(--rush-ink)_30%)]",
        error:
          "border border-rush-destructive/30 bg-rush-destructive/10 text-[color-mix(in_oklab,var(--rush-destructive),var(--rush-ink)_30%)]",
        empty:
          "flex-col items-center justify-center border border-dashed border-rush-secondary/40 px-6 py-10 text-center text-rush-secondary",
      },
    },
    defaultVariants: { variant: "tip" },
  },
);

const ICONS = { tip: IconInfoCircle, warning: IconAlertTriangle, error: IconAlertCircle };

type NoticeProps = ComponentProps<"div"> &
  VariantProps<typeof noticeVariants> & {
    /** At the end, or under the text on narrow screens: a link or button that resolves the notice. */
    action?: ReactNode;
  };

/**
 * A tip, warning, error, or empty state in the page. Errors take
 * `role="alert"`; a tip or warning that appears after an action takes `role="status"`.
 */
export function Notice({ variant = "tip", action, className, children, ...props }: NoticeProps) {
  const empty = variant === "empty";
  const Icon = empty ? null : ICONS[variant ?? "tip"];
  return (
    <div data-slot="notice" className={cn(noticeVariants({ variant }), className)} {...props}>
      {Icon && <Icon aria-hidden />}
      {/* The action drops under the text when the two no longer fit side by side. */}
      <div
        className={
          empty ? "contents" : "flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2"
        }
      >
        <div className={empty ? "min-w-0" : "min-w-0 flex-1 basis-40"}>{children}</div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
