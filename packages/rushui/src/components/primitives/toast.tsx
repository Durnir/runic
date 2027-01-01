"use client";

import { Toast as Primitive } from "@base-ui/react/toast";
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCheck,
  IconInfoCircle,
  IconX,
} from "@tabler/icons-react";
import { Button } from "./button.js";
import { Spinner } from "./spinner.js";

/** Draws an icon in the toast's lead tile. A toast without a type has text only. */
const LEADS = {
  info: IconInfoCircle,
  success: IconCheck,
  warning: IconAlertTriangle,
  error: IconAlertCircle,
  loading: Spinner,
};

type ToastProviderProps = Primitive.Provider.Props & {
  /**
   * Where toasts stack in the window. The newest sits nearest the edge. On narrow
   * screens they fill the width, so only top or bottom matters.
   */
  position?:
    | "top-start"
    | "top-center"
    | "top-end"
    | "bottom-start"
    | "bottom-center"
    | "bottom-end";
  /** Names the region that holds the toasts, for screen readers. */
  label?: string;
  /** The accessible name of the button that closes a toast. */
  closeLabel?: string;
};

/** Shows toasts above the app. Put one around it, near the root. */
export function ToastProvider({
  position = "bottom-end",
  label = "Notifications",
  closeLabel = "Close",
  children,
  ...props
}: ToastProviderProps) {
  return (
    <Primitive.Provider {...props}>
      {children}
      <Primitive.Portal>
        <Primitive.Viewport
          data-slot="toast-viewport"
          data-position={position}
          aria-label={label}
          className="rush-toasts font-rush"
        >
          <Toasts edge={position.startsWith("top") ? "up" : "down"} closeLabel={closeLabel} />
        </Primitive.Viewport>
      </Primitive.Portal>
    </Primitive.Provider>
  );
}

function Toasts({ edge, closeLabel }: { edge: "up" | "down"; closeLabel: string }) {
  const { toasts } = Primitive.useToastManager();
  return toasts.map((toast) => {
    const Lead = LEADS[toast.type as keyof typeof LEADS];
    return (
      <Primitive.Root
        key={toast.id}
        toast={toast}
        swipeDirection={[edge, "left", "right"]}
        data-slot="toast"
        className="rush-toast rush-panel rush-overlay rounded-rush bg-rush-popover text-rush-ink"
      >
        <Primitive.Content data-slot="toast-content" className="rush-toast-content">
          {Lead && (
            <span data-slot="toast-lead" className="rush-notice-lead" aria-hidden="true">
              <Lead />
            </span>
          )}
          <div className="rush-notice-body">
            <div className="rush-notice-text">
              <Primitive.Title render={<div />} data-slot="toast-title" className="font-semibold" />
              <Primitive.Description
                render={<div />}
                data-slot="toast-description"
                className="text-rush-secondary first:text-rush-ink"
              />
            </div>
            {toast.actionProps && (
              <div className="rush-notice-action pointer-coarse:my-0">
                <Primitive.Action
                  data-slot="toast-action"
                  render={
                    <Button
                      size="sm"
                      variant="secondary"
                      className="min-h-[calc(var(--rush-control-height)-2*var(--rush-lead-inset))]"
                    />
                  }
                />
              </div>
            )}
          </div>
          <Primitive.Close
            data-slot="toast-close"
            aria-label={closeLabel}
            // Base UI hides this until the stack is hovered. These never collapse,
            // so a screen reader on a phone can always reach it.
            aria-hidden={undefined}
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="m-(--rush-lead-inset) ms-0 size-[calc(var(--rush-control-height)-2*var(--rush-lead-inset))] pointer-coarse:m-0"
              />
            }
          >
            <IconX aria-hidden="true" />
          </Primitive.Close>
        </Primitive.Content>
      </Primitive.Root>
    );
  });
}

/**
 * Adds, updates and closes toasts from a component inside `ToastProvider`.
 * `add` returns the toast's id, and `promise` follows a task from loading to done.
 */
export const useToast = Primitive.useToastManager;

/**
 * Makes a manager for toasts raised outside React, such as in a request helper.
 * Pass it to `ToastProvider` as `toastManager`.
 */
export const createToastManager = Primitive.createToastManager;
