import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { createToastManager, ToastProvider, useToast } from "../src/index.js";

afterEach(cleanup);

function Save() {
  const toast = useToast();
  return (
    <>
      <button
        type="button"
        onClick={() => toast.add({ type: "success", title: "Saved", description: "All shifts" })}
      >
        Save
      </button>
      <button type="button" onClick={() => toast.add({ title: "Copied" })}>
        Copy
      </button>
    </>
  );
}

it("adds a toast to a named region, with an icon for its type", async () => {
  const view = render(
    <ToastProvider label="Messages" closeLabel="Dismiss" position="top-center">
      <Save />
    </ToastProvider>,
  );
  const region = await view.findByRole("region", { name: "Messages" });
  expect(region.dataset.position).toBe("top-center");
  fireEvent.click(view.getByRole("button", { name: "Save" }));
  const saved = within(region).getByRole("dialog", { name: "Saved" });
  expect(saved.dataset.type).toBe("success");
  expect(saved.textContent).toContain("All shifts");
  const lead = saved.querySelector('[data-slot="toast-lead"]');
  expect(lead?.getAttribute("aria-hidden")).toBe("true");
  expect(lead?.querySelector("svg")).toBeTruthy();
  // Screen readers can reach the button whether or not the toasts are hovered.
  const close = within(saved).getByRole("button", { name: "Dismiss" });
  fireEvent.click(view.getByRole("button", { name: "Copy" }));
  const copied = within(region).getByRole("dialog", { name: "Copied" });
  expect(copied.querySelector('[data-slot="toast-lead"]')).toBeNull();
  fireEvent.click(close);
  await waitFor(() => expect(within(region).queryByRole("dialog", { name: "Saved" })).toBeNull());
  expect(copied.isConnected).toBe(true);
});

it("runs a toast's action and follows a promise from outside React", async () => {
  const toasts = createToastManager();
  const view = render(
    <ToastProvider toastManager={toasts}>
      <p>App</p>
    </ToastProvider>,
  );
  await view.findByRole("region", { name: "Notifications" });
  const undo = vi.fn();
  act(() => {
    toasts.add({ title: "Order cleared", actionProps: { children: "Undo", onClick: undo } });
  });
  fireEvent.click(view.getByRole("button", { name: "Undo" }));
  expect(undo).toHaveBeenCalledOnce();

  let finish = (_: string) => {};
  const task = new Promise<string>((resolve) => {
    finish = resolve;
  });
  act(() => {
    toasts.promise(task, {
      loading: { title: "Sending" },
      success: (name) => ({ title: `Sent to ${name}` }),
      error: { title: "Not sent" },
    });
  });
  const sending = view.getByRole("dialog", { name: "Sending" });
  expect(sending.querySelector('[data-slot="spinner"]')).toBeTruthy();
  await act(async () => finish("Maja"));
  const sent = view.getByRole("dialog", { name: "Sent to Maja" });
  expect(sent).toBe(sending);
  expect(sent.dataset.type).toBe("success");
  expect(sent.querySelector('[data-slot="spinner"]')).toBeNull();
});
