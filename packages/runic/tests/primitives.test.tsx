import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  Progress,
  Slider,
  Spinner,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "../src/index.js";

afterEach(cleanup);
it("keeps one selected option in a single-selection toggle group", () => {
  const view = render(
    <ToggleGroup aria-label="View" defaultValue={["list"]}>
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
    </ToggleGroup>,
  );
  const list = view.getByRole("button", { name: "List" });
  const grid = view.getByRole("button", { name: "Grid" });
  expect(list.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(grid);
  expect(grid.getAttribute("aria-pressed")).toBe("true");
  expect(list.getAttribute("aria-pressed")).toBe("false");
});

it("submits one value for a single-thumb slider", () => {
  const view = render(
    <form aria-label="Audio">
      <Slider name="volume" defaultValue={40} aria-label="Volume" />
    </form>,
  );
  const form = view.getByRole("form", { name: "Audio" }) as HTMLFormElement;
  expect(new FormData(form).getAll("volume")).toEqual(["40"]);
});

it("represents an indeterminate task without a made-up percentage", () => {
  const view = render(<Progress value={null} aria-label="Indexing" />);
  const bar = view.getByRole("progressbar", { name: "Indexing" });
  expect(bar.hasAttribute("aria-valuenow")).toBe(false);
  expect(bar.querySelector('[data-slot="progress-indicator"][data-indeterminate]')).toBeTruthy();
  view.rerender(<Spinner aria-label="Indexing" />);
  expect(view.getByRole("status", { name: "Indexing" })).toBeTruthy();
});

it("supports avatar initials and renders a linked badge with a native anchor", () => {
  const view = render(
    <>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Badge variant="link" render={<a href="/departures" />}>
        Departures
      </Badge>
    </>,
  );
  expect(view.getByText("AL")).toBeTruthy();
  expect(view.getByRole("link", { name: "Departures" }).getAttribute("href")).toBe("/departures");
});

it("allows consumers to override token-based corner radii", () => {
  const view = render(<Button className="rounded-none">Save</Button>);
  const classes = view.getByRole("button").classList;
  expect(classes.contains("rounded-none")).toBe(true);
  expect(classes.contains("rounded-runic-button")).toBe(false);
});

it("drops the cut corner when a consumer overrides a surface's radius", () => {
  const view = render(
    <Card data-testid="card" className="rounded-none">
      Route
    </Card>,
  );
  const classes = view.getByTestId("card").classList;
  expect(classes.contains("rounded-none")).toBe(true);
  expect(classes.contains("rounded-runic")).toBe(false);
  expect(classes.contains("rounded-tl-runic-cut")).toBe(false);
});

it("rounds a surface with the radius token", () => {
  const view = render(<Card data-testid="card">Route</Card>);
  const classes = view.getByTestId("card").classList;
  expect(classes.contains("rounded-runic")).toBe(true);
  expect([...classes].some((name) => name.includes("cut"))).toBe(false);
});

it("lets a radius override replace the surface radius", () => {
  const view = render(
    <Card data-testid="card" className="rounded-runic-sm">
      Route
    </Card>,
  );
  const classes = view.getByTestId("card").classList;
  expect(classes.contains("rounded-runic-sm")).toBe(true);
  expect(classes.contains("rounded-runic")).toBe(false);
});

it("separates breadcrumbs with a decorative dot", () => {
  const view = render(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/routes">Routes</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator data-testid="separator" />
        <BreadcrumbItem>
          <BreadcrumbPage>Book</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );
  expect(view.getAllByRole("listitem")).toHaveLength(2);
  const separator = view.getByTestId("separator");
  expect(separator.getAttribute("aria-hidden")).toBe("true");
  expect(separator.textContent).toBe("");
  const mark = separator.querySelector("svg");
  expect(mark?.getAttribute("aria-hidden")).toBe("true");
  expect(mark?.hasAttribute("data-rune")).toBe(true);
  expect(mark?.querySelector("circle")).not.toBeNull();
});

it("marks pressed toggles and the current page without an ink fill", () => {
  const view = render(
    <>
      <Toggle aria-label="Bicycle" defaultPressed />
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#2" isActive>
              2
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </>,
  );
  const toggle = view.getByRole("button", { name: "Bicycle" });
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(toggle.classList.contains("relative")).toBe(true);
  expect(toggle.classList.contains("aria-pressed:bg-runic-inlay")).toBe(true);
  expect(toggle.classList.contains("aria-pressed:bg-runic-primary")).toBe(false);
  const page = view.getByRole("link", { name: "2" });
  expect(page.getAttribute("aria-current")).toBe("page");
  expect(page.classList.contains("relative")).toBe(true);
  expect(page.classList.contains("bg-runic-primary")).toBe(false);
  expect(page.classList.contains("aria-[current=page]:bg-runic-inlay")).toBe(true);
});
