import { IconAlertCircle, IconAlertTriangle, IconInfoCircle } from "@tabler/icons-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../classes.js";

const ICONS = { tip: IconInfoCircle, warning: IconAlertTriangle, error: IconAlertCircle };

type NoticeProps = ComponentProps<"div"> & {
  /**
   * `tip` for guidance, `warning` for a risk, `error` for a problem to fix and
   * `empty` for a section with nothing in it yet. Tips, warnings and errors draw
   * an icon in a lead tile, so their meaning never rests on colour.
   */
  variant?: "tip" | "warning" | "error" | "empty" | null;
  /** At the end, or under the text on narrow screens: a link or button that resolves the notice. */
  action?: ReactNode;
};

/**
 * A tip, warning, error, or empty state in the page. Set `role="alert"` on an
 * error that appears after an action, and `role="status"` on a tip or warning
 * that does.
 */
export function Notice({ variant = "tip", action, className, children, ...props }: NoticeProps) {
  const kind = variant ?? "tip";
  const Icon = kind === "empty" ? null : ICONS[kind];
  return (
    <div
      data-slot="notice"
      data-variant={kind}
      className={cn("rush-notice rounded-rush font-rush text-rush-ink", className)}
      {...props}
    >
      {Icon ? (
        <>
          <span data-slot="notice-lead" className="rush-notice-lead" aria-hidden="true">
            <Icon />
          </span>
          {/* The action drops under the text when the two no longer fit side by side. */}
          <div className="rush-notice-body">
            <div className="rush-notice-text">{children}</div>
            {action && <div className="rush-notice-action">{action}</div>}
          </div>
        </>
      ) : (
        <>
          <div className="max-w-full">{children}</div>
          {action && <div className="max-w-full">{action}</div>}
        </>
      )}
    </div>
  );
}
