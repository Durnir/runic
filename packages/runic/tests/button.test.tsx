import { fireEvent, render } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Button } from "../src/index.js";

it("forwards actions and respects disabled state", () => {
  const press = vi.fn();
  const view = render(<Button onClick={press}>Save</Button>);
  const button = view.getByRole("button", { name: "Save" });
  fireEvent.click(button);
  view.rerender(
    <Button disabled onClick={press}>
      Save
    </Button>,
  );
  fireEvent.click(button);
  expect(press).toHaveBeenCalledTimes(1);
});
