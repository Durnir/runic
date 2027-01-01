import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Checkbox, Label, RadioGroup, RadioGroupItem, Switch, Textarea } from "../src/index.js";

afterEach(cleanup);
it("submits enabled values through a native form", () => {
  const view = render(
    <form aria-label="Preferences">
      <Label>
        <Checkbox name="alerts" defaultChecked />
        Alerts
      </Label>
      <Label>
        <Switch name="sync" defaultChecked disabled />
        Sync
      </Label>
      <RadioGroup name="interval" aria-label="Interval" defaultValue="weekly">
        <Label>
          <RadioGroupItem value="daily" />
          Daily
        </Label>
        <Label>
          <RadioGroupItem value="weekly" />
          Weekly
        </Label>
      </RadioGroup>
      <Label htmlFor="message">Message</Label>
      <Textarea id="message" name="message" defaultValue="Initial" />
    </form>,
  );
  const form = view.getByRole("form") as HTMLFormElement;
  expect(new FormData(form).has("alerts")).toBe(true);
  fireEvent.click(view.getByRole("checkbox"));
  fireEvent.click(view.getByRole("radio", { name: "Daily" }));
  fireEvent.change(view.getByRole("textbox", { name: "Message" }), {
    target: { value: "Updated" },
  });
  expect(Object.fromEntries(new FormData(form))).toEqual({ interval: "daily", message: "Updated" });
});
it("resolves class callbacks and leaves controlled values to the consumer", () => {
  const change = vi.fn();
  const view = render(
    <Switch
      aria-label="Backups"
      checked
      onCheckedChange={change}
      className={(state) => (state.checked ? "w-12" : "w-10")}
    />,
  );
  const control = view.getByRole("switch");
  expect(control.classList.contains("w-12")).toBe(true);
  expect(control.classList.contains("w-9")).toBe(false);
  fireEvent.click(control);
  expect(change.mock.calls[0][0]).toBe(false);
  expect(control.getAttribute("aria-checked")).toBe("true");
});
it("exposes an indeterminate checkbox as mixed", () => {
  const view = render(<Checkbox aria-label="All" indeterminate />);
  expect(view.getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed");
});
it("keeps the radio mark mounted so it can grow in and out", () => {
  const view = render(
    <RadioGroup aria-label="Start time" defaultValue="0830">
      <Label>
        <RadioGroupItem value="0830" />
        08:30
      </Label>
      <Label>
        <RadioGroupItem value="1415" />
        14:15
      </Label>
    </RadioGroup>,
  );
  const later = view.getByRole("radio", { name: "14:15" });
  const mark = later.querySelector(".rush-radio-mark");
  expect(mark).not.toBeNull();
  expect(mark?.hasAttribute("data-unchecked")).toBe(true);
  fireEvent.click(later);
  expect(mark?.hasAttribute("data-checked")).toBe(true);
  const earlier = view.getByRole("radio", { name: "08:30" });
  expect(earlier.querySelector(".rush-radio-mark")?.hasAttribute("data-unchecked")).toBe(true);
});
it("draws the checkbox mark as one normalised path", () => {
  const view = render(
    <>
      <Checkbox aria-label="Breakfast" />
      <Checkbox aria-label="All" indeterminate />
    </>,
  );
  const check = view.getByRole("checkbox", { name: "Breakfast" }).querySelector("path");
  expect(check?.getAttribute("pathLength")).toBe("1");
  expect(check?.classList.contains("rush-check-path")).toBe(true);
  expect(check?.closest("svg")?.getAttribute("stroke-linecap")).toBe("butt");
  const bar = view.getByRole("checkbox", { name: "All" }).querySelector("path");
  expect(bar?.getAttribute("d")).toBe("M3.5 8H12.5");
  expect(bar?.getAttribute("pathLength")).toBe("1");
});
