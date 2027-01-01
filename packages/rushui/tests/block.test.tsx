import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  Button,
  Combobox,
  ComboboxInput,
  Field,
  Input,
  RadioGroup,
  RadioGroupOption,
  Select,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "../src/index.js";

afterEach(cleanup);
const leadOf = (button: HTMLElement) => button.querySelector('[data-slot="button-lead"]');

describe("Button lead", () => {
  it("gives destructive buttons a cross that screen readers skip", () => {
    const view = render(<Button variant="destructive">Cancel order</Button>);
    const button = view.getByRole("button", { name: "Cancel order" });
    expect(button.hasAttribute("data-lead")).toBe(true);
    expect(leadOf(button)?.getAttribute("aria-hidden")).toBe("true");
    expect(leadOf(button)?.querySelector("svg")).not.toBeNull();
  });
  it("keeps main buttons and other variants to one tile until they are given a lead", () => {
    const view = render(
      <>
        <Button>Order</Button>
        <Button variant="secondary">Share</Button>
        <Button variant="secondary" lead={<i data-testid="mark" />}>
          Export
        </Button>
      </>,
    );
    for (const name of ["Order", "Share"]) {
      expect(view.getByRole("button", { name }).querySelector("svg")).toBeNull();
      expect(leadOf(view.getByRole("button", { name }))).toBeNull();
    }
    expect(
      leadOf(view.getByRole("button", { name: "Export" }))?.contains(view.getByTestId("mark")),
    ).toBe(true);
  });
  it("drops the tile for null or false, and for icon and link buttons", () => {
    const view = render(
      <>
        <Button variant="destructive" lead={null}>
          Delete
        </Button>
        <Button lead={false}>Back</Button>
        <Button size="icon" aria-label="Search" />
        <Button variant="link" lead={<i />}>
          Terms
        </Button>
      </>,
    );
    for (const button of view.getAllByRole("button")) {
      expect(leadOf(button)).toBeNull();
      expect(button.hasAttribute("data-lead")).toBe(false);
    }
  });
});

describe("Field", () => {
  it("names the control and links its hint and error", () => {
    const view = render(
      <Field label="Email" description="For your receipt." error="Enter an email address.">
        <Input name="email" />
      </Field>,
    );
    const input = view.getByRole("textbox", { name: "Email" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const described = (input.getAttribute("aria-describedby") ?? "")
      .split(" ")
      .map((id) => document.getElementById(id)?.textContent);
    expect(described).toContain("For your receipt.");
    expect(described).toContain("Enter an email address.");
  });
  it("is valid with no error, and shows a lead only when it has one", () => {
    const view = render(
      <>
        <Field label="Weight" lead="kg">
          <Input />
        </Field>
        <Field label="Notes">
          <Textarea />
        </Field>
      </>,
    );
    const weight = view.getByRole("textbox", { name: "Weight" });
    const notes = view.getByRole("textbox", { name: "Notes" });
    expect(weight.getAttribute("aria-invalid")).not.toBe("true");
    const lead = '[data-slot="field-lead"]';
    expect(weight.closest('[data-slot="field"]')?.querySelector(lead)?.textContent).toBe("kg");
    expect(notes.closest('[data-slot="field"]')?.querySelector(lead)).toBeNull();
  });
  it("names a select, and leaves a combobox's button its own name", () => {
    const view = render(
      <>
        <Field label="Port">
          <Select>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
          </Select>
        </Field>
        <Field label="City">
          <Combobox items={["Flat white"]}>
            <ComboboxInput triggerLabel="Show cities" />
          </Combobox>
        </Field>
      </>,
    );
    expect(view.getByRole("combobox", { name: "Port" })).toBeTruthy();
    expect(view.getByRole("combobox", { name: "City" })).toBeTruthy();
    expect(view.getByRole("button", { name: "Show cities" })).toBeTruthy();
  });
});

it("names a radio option by its choice and describes it with the rest of the row", () => {
  const view = render(
    <RadioGroup aria-label="Start time" name="start" defaultValue="0730">
      <RadioGroupOption value="0730" description="Bar, 8 hours" detail="Open">
        07:30
      </RadioGroupOption>
      <RadioGroupOption value="1115">11:15</RadioGroupOption>
    </RadioGroup>,
  );
  const early = view.getByRole("radio", { name: "07:30" });
  const described = (early.getAttribute("aria-describedby") ?? "")
    .split(" ")
    .map((id) => document.getElementById(id)?.textContent);
  expect(described).toEqual(["Bar, 8 hours", "Open"]);
  const late = view.getByRole("radio", { name: "11:15" });
  expect(late.hasAttribute("aria-describedby")).toBe(false);
  // The whole row is the target.
  fireEvent.click(view.getByText("11:15"));
  expect(late.getAttribute("aria-checked")).toBe("true");
});
