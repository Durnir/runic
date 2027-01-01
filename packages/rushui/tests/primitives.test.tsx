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
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Input,
  Notice,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  Progress,
  Slider,
  Spinner,
  Switch,
  Table,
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
  const spinner = view.getByRole("status", { name: "Indexing" });
  expect(spinner.getAttribute("fill")).toBe("currentColor");
  expect(spinner.querySelectorAll(".rush-spinner-block")).toHaveLength(1);
});

it("supports avatar initials and renders a linked badge with a native anchor", () => {
  const view = render(
    <>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Badge variant="link" render={<a href="/shifts" />}>
        Open shifts
      </Badge>
    </>,
  );
  expect(view.getByText("AL")).toBeTruthy();
  expect(view.getByRole("link", { name: "Open shifts" }).getAttribute("href")).toBe("/shifts");
});

it("gives status badges a decorative icon unless told otherwise", () => {
  const view = render(
    <>
      <Badge variant="warning">Delayed</Badge>
      <Badge variant="secondary">Full</Badge>
      <Badge variant="success" lead={null}>
        On time
      </Badge>
      <Badge variant="secondary" lead={<svg data-testid="lock" />}>
        Locked
      </Badge>
      <Badge variant="success" render={<a href="/arrivals" />}>
        Arrived
      </Badge>
      <Badge variant="secondary" render={<a href="/tags">Tagged</a>} />
    </>,
  );
  const lead = (text: string) =>
    view.getByText(text).closest('[data-slot="badge"]')?.querySelector('[data-slot="badge-lead"]');
  expect(lead("Delayed")?.getAttribute("aria-hidden")).toBe("true");
  expect(lead("Delayed")?.querySelector("svg")).toBeTruthy();
  expect(lead("Full")).toBeNull();
  expect(lead("On time")).toBeNull();
  expect(lead("Locked")?.contains(view.getByTestId("lock"))).toBe(true);
  // A linked badge is named by its words alone.
  expect(lead("Arrived")).toBeTruthy();
  expect(view.getByRole("link", { name: "Arrived" })).toBeTruthy();
  expect(view.getByRole("link", { name: "Tagged" })).toBeTruthy();
});

it("draws a notice's icon in a hidden lead tile, and none for an empty state", () => {
  const view = render(
    <>
      <Notice role="alert" variant="error" action={<button type="button">Retry</button>}>
        The order was not sent.
      </Notice>
      <Notice data-testid="empty" variant="empty">
        No shifts next week yet
      </Notice>
    </>,
  );
  const alert = view.getByRole("alert");
  const lead = alert.querySelector('[data-slot="notice-lead"]');
  expect(lead?.getAttribute("aria-hidden")).toBe("true");
  expect(lead?.querySelector("svg")).toBeTruthy();
  expect(view.getByRole("button", { name: "Retry" })).toBeTruthy();
  expect(view.getByTestId("empty").querySelector("svg")).toBeNull();
});

it("allows consumers to override token-based corner radii", () => {
  const view = render(<Button className="rounded-none">Save</Button>);
  const classes = view.getByRole("button").classList;
  expect(classes.contains("rounded-none")).toBe(true);
  expect(classes.contains("rounded-rush-button")).toBe(false);
});

it("drops the cut corner when a consumer overrides a surface's radius", () => {
  const view = render(
    <Card data-testid="card" className="rounded-none">
      Shift
    </Card>,
  );
  const classes = view.getByTestId("card").classList;
  expect(classes.contains("rounded-none")).toBe(true);
  expect(classes.contains("rounded-rush")).toBe(false);
  expect(classes.contains("rounded-tl-rush-cut")).toBe(false);
});

it("rounds a surface with the radius token", () => {
  const view = render(<Card data-testid="card">Shift</Card>);
  const classes = view.getByTestId("card").classList;
  expect(classes.contains("rounded-rush")).toBe(true);
  expect([...classes].some((name) => name.includes("cut"))).toBe(false);
});

it("lets a radius override replace the surface radius", () => {
  const view = render(
    <Card data-testid="card" className="rounded-rush-sm">
      Shift
    </Card>,
  );
  const classes = view.getByTestId("card").classList;
  expect(classes.contains("rounded-rush-sm")).toBe(true);
  expect(classes.contains("rounded-rush")).toBe(false);
});

it("separates breadcrumbs with a decorative dot", () => {
  const view = render(
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/menu">Menu</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator data-testid="separator" />
        <BreadcrumbItem>
          <BreadcrumbPage>Order</BreadcrumbPage>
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
  expect(mark?.hasAttribute("data-dot")).toBe(true);
  expect(mark?.querySelector("circle")).not.toBeNull();
});

it("gives pressed toggles and the current page a hidden fill for their state", () => {
  const view = render(
    <>
      <Toggle aria-label="Extra shot" defaultPressed />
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
  const toggle = view.getByRole("button", { name: "Extra shot" });
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  const page = view.getByRole("link", { name: "2" });
  expect(page.getAttribute("aria-current")).toBe("page");
  for (const tile of [toggle, page]) {
    expect(tile.classList.contains("rush-tile")).toBe(true);
    const fill = tile.querySelector('[data-slot="tile-mark"]');
    expect(fill?.getAttribute("aria-hidden")).toBe("true");
  }
});

it("passes a small size to the styles and keeps an input's native width", () => {
  const view = render(
    <>
      <Input aria-label="Search" size="sm" />
      <Input aria-label="Code" size={6} />
      <Checkbox aria-label="Select" size="sm" />
      <Switch aria-label="Open" size="sm" />
      <Switch aria-label="Alerts" />
      <Table density="compact" aria-label="Shifts" />
      <Table aria-label="Prices" />
    </>,
  );
  const search = view.getByRole("textbox", { name: "Search" });
  expect(search.dataset.size).toBe("sm");
  expect(search.hasAttribute("size")).toBe(false);
  const code = view.getByRole("textbox", { name: "Code" });
  expect(code.dataset.size).toBe("default");
  expect(code.getAttribute("size")).toBe("6");
  expect(view.getByRole("checkbox", { name: "Select" }).dataset.size).toBe("sm");
  expect(view.getByRole("switch", { name: "Open" }).dataset.size).toBe("sm");
  expect(view.getByRole("switch", { name: "Alerts" }).dataset.size).toBe("default");
  expect(view.getByRole("table", { name: "Shifts" }).dataset.rushDensity).toBe("compact");
  // Without a density of its own, a table follows the page.
  expect(view.getByRole("table", { name: "Prices" }).dataset.rushDensity).toBeUndefined();
});

it("draws a collapsible trigger as a button with a chevron, unless it renders another control", () => {
  const view = render(
    <>
      <Collapsible>
        <CollapsibleTrigger className="mt-2">3 items</CollapsibleTrigger>
        <CollapsibleContent>Cheese scone</CollapsibleContent>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger render={<Button variant="ghost" />}>Details</CollapsibleTrigger>
        <CollapsibleContent>Table 4</CollapsibleContent>
      </Collapsible>
    </>,
  );
  const items = view.getByRole("button", { name: "3 items" });
  expect(items.dataset.slot).toBe("collapsible-trigger");
  expect(items.dataset.size).toBe("sm");
  expect(items.classList).toContain("mt-2");
  expect(items.querySelectorAll("svg")).toHaveLength(1);
  const details = view.getByRole("button", { name: "Details" });
  expect(details.querySelector("svg")).toBeNull();
  for (const [trigger, text] of [
    [items, "Cheese scone"],
    [details, "Table 4"],
  ] as const) {
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(view.getByText(text)).toBeTruthy();
  }
});
