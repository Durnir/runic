import { fireEvent, render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Card, Input } from "../src/index.js";

it("keeps a labelled field accessible inside a card and forwards changes", () => {
  const onChange = vi.fn();
  const view = render(
    <Card className="p-4">
      <label htmlFor="name">Name</label>
      <Input id="name" name="name" onChange={onChange} />
    </Card>,
  );
  const field = view.getByRole("textbox", { name: "Name" });
  fireEvent.change(field, { target: { value: "RushUI" } });
  expect(onChange).toHaveBeenCalledOnce();
  expect(field.closest('[data-slot="card"]')?.classList.contains("p-4")).toBe(true);
});
