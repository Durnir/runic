import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  Checklist,
  ChecklistGroup,
  ChecklistItem,
  OpenSlot,
  SegmentedMeter,
  SLOT_GRID_MAX_COLUMNS,
  Slot,
  SlotGrid,
  SlotGroup,
  segmentedMeterLabel,
  segmentedMeterLayout,
  segmentedMeterRuns,
  slotGridBreakpoint,
  slotGridColumns,
  TallyCell,
  TallyStrip,
} from "../src/index.js";

afterEach(cleanup);
const styles = readFileSync("src/styles.css", "utf8");

describe("slot grid wrapping", () => {
  it("wraps whole groups into full rows", () => {
    expect(slotGridColumns(8)).toEqual([1, 2, 4, 8]);
    expect(slotGridColumns(4)).toEqual([1, 2, 4]);
    expect(slotGridColumns(6)).toEqual([1, 2, 3, 6]);
    expect(slotGridColumns(1)).toEqual([1]);
    expect(slotGridColumns(0)).toEqual([1]);
  });

  it("caps the columns at maxColumns and at what the stylesheet lays out", () => {
    expect(slotGridColumns(8, 4)).toEqual([1, 2, 4]);
    expect(slotGridColumns(24)).toEqual([1, 2, 3, 4, 6, 8, 12]);
    expect(Math.max(...slotGridColumns(48))).toBeLessThanOrEqual(SLOT_GRID_MAX_COLUMNS);
  });

  it("fits eight compact groups in a 1200px column, but not eight default ones", () => {
    expect(slotGridBreakpoint(2)).toBe(20.5);
    expect(slotGridBreakpoint(8, "compact")).toBe(70.625);
    expect(slotGridBreakpoint(8, "compact") * 16).toBeLessThanOrEqual(1200);
    expect(slotGridBreakpoint(8) * 16).toBeGreaterThan(1200);
    // A 390px phone (358px column) shows two groups side by side.
    expect(slotGridBreakpoint(2) * 16).toBeLessThanOrEqual(358);
  });

  it("writes a container query for every column count and density", () => {
    for (const density of ["default", "compact"] as const) {
      for (let columns = 2; columns <= SLOT_GRID_MAX_COLUMNS; columns++) {
        const width = slotGridBreakpoint(columns, density);
        const rule = new RegExp(
          `@container rush-slot-grid \\(width >= ${String(width).replace(".", "\\.")}rem\\) \\{\\s*` +
            `\\.rush-slot-grid\\[data-density="${density}"\\] > \\.rush-slot-groups\\[data-columns~="${columns}"\\] \\{\\s*` +
            `--rush-slot-columns: ${columns};`,
        );
        expect(styles).toMatch(rule);
      }
    }
  });

  it("counts its groups and lists the columns they can use", () => {
    const view = render(
      <SlotGrid density="compact" data-testid="grid">
        {[1, 2, 3, 4].map((group) => (
          <SlotGroup key={group} label={`Group ${group}`} count="0/5">
            <OpenSlot />
          </SlotGroup>
        ))}
      </SlotGrid>,
    );
    const grid = view.getByTestId("grid");
    expect(grid.dataset.density).toBe("compact");
    expect(grid.querySelector("[data-columns]")?.getAttribute("data-columns")).toBe("1 2 4");
    expect(view.getByRole("list", { name: "Group 2" })).toBeTruthy();
    expect(view.getAllByText("Open")).toHaveLength(4);
  });
});

describe("slots", () => {
  it("keeps a long title whole for assistive tech and in the tooltip", () => {
    const view = render(
      <SlotGrid>
        <SlotGroup label="Group 1">
          <Slot
            accent="#845c2f"
            title="Bartholomew Underhill-Ravensworth"
            subtitle="Protection"
            glyph={<svg aria-label="Tank" role="img" />}
          />
        </SlotGroup>
      </SlotGrid>,
    );
    const slot = view.getByRole("listitem");
    expect(slot.getAttribute("title")).toBe("Bartholomew Underhill-Ravensworth, Protection");
    expect(slot.textContent).toContain("Bartholomew Underhill-Ravensworth");
    expect(slot.querySelector('[data-slot="slot-title"]')?.classList.contains("truncate")).toBe(
      true,
    );
    expect(slot.style.getPropertyValue("--rush-slot-accent")).toBe("#845c2f");
    expect(slot.hasAttribute("data-accent")).toBe(true);
  });

  it("submits selected slots through a plain form", () => {
    const view = render(
      <form aria-label="Roster">
        <SlotGrid>
          <SlotGroup label="Group 1">
            <Slot selectable name="player" value="bram" title="Bram Holt" defaultChecked />
            <Slot selectable name="player" value="corra" title="Corra Vane" />
          </SlotGroup>
        </SlotGrid>
      </form>,
    );
    const form = view.getByRole("form") as HTMLFormElement;
    expect(new FormData(form).getAll("player")).toEqual(["bram"]);
    const corra = view.getByRole("checkbox", { name: "Corra Vane" });
    expect(corra.closest("label")?.getAttribute("data-slot")).toBe("slot");
    fireEvent.click(view.getByText("Corra Vane"));
    expect(new FormData(form).getAll("player")).toEqual(["bram", "corra"]);
  });

  it("names a selectable slot's checkbox with its title and subtitle apart", () => {
    const view = render(
      <SlotGrid>
        <SlotGroup label="Group 1">
          <Slot
            selectable
            name="player"
            value="bram"
            title="Bram Holt"
            subtitle="Protection Warrior"
          />
          <Slot title="Corra Vane" subtitle="Holy Paladin" />
          <Slot title="Edric Fane" />
        </SlotGroup>
      </SlotGrid>,
    );
    const box = view.getByRole("checkbox", { name: "Bram Holt, Protection Warrior" });
    expect(box.closest("label")?.textContent).toBe("Bram Holt, Protection Warrior");
    const [, corra, edric] = view.getAllByRole("listitem");
    expect(corra.textContent).toBe("Corra Vane, Holy Paladin");
    expect(edric.textContent).toBe("Edric Fane");
    expect(edric.querySelector(".rush-slot-separator")).toBeNull();
    // The comma sits inside the title, so browsers read no space before it.
    const separator = corra.querySelector(".rush-slot-separator");
    expect(separator?.parentElement?.dataset.slot).toBe("slot-title");
    expect(styles).toMatch(
      /\.rush-slot-separator \{\s*color: transparent;\s*forced-color-adjust: none;/,
    );
  });

  it("merges title and subtitle classes onto their parts", () => {
    const view = render(
      <SlotGrid>
        <SlotGroup label="Group 1">
          <Slot
            title="Bram Holt"
            subtitle="Protection Warrior"
            titleClassName="text-warrior"
            subtitleClassName="italic"
          />
          <Slot
            selectable
            name="player"
            value="corra"
            title="Corra Vane"
            titleClassName="underline"
          />
        </SlotGroup>
      </SlotGrid>,
    );
    const titles = view.container.querySelectorAll('[data-slot="slot-title"]');
    expect([...titles[0].classList]).toEqual(
      expect.arrayContaining(["rush-slot-title", "truncate", "font-semibold", "text-warrior"]),
    );
    expect(titles[1].classList.contains("underline")).toBe(true);
    const subtitle = view.container.querySelector('[data-slot="slot-subtitle"]');
    expect([...(subtitle?.classList ?? [])]).toEqual(
      expect.arrayContaining(["rush-slot-subtitle", "text-rush-secondary", "italic"]),
    );
  });
});

describe("segmented meter", () => {
  const segments = [
    { value: 2, color: "#845c2f", label: "tanks" },
    { value: 0, color: "#a14170", label: "scouts" },
    { value: 3, color: "#0262c2", label: "healers" },
    { value: 5, color: "#026e85", label: "damage" },
  ];

  it("speaks a generated label that skips empty segments", () => {
    expect(segmentedMeterLabel(20, segments)).toBe("10 of 20: 2 tanks, 3 healers, 5 damage");
    expect(segmentedMeterLabel(20, [])).toBe("0 of 20");
    const view = render(<SegmentedMeter total={20} segments={segments} showCount />);
    const meter = view.getByRole("img", { name: "10 of 20: 2 tanks, 3 healers, 5 damage" });
    expect(meter.querySelectorAll('[data-slot="segmented-meter-run"]')).toHaveLength(3);
    const count = view.container.querySelector('[data-slot="segmented-meter-count"]');
    expect(count?.textContent).toBe("10/20");
    expect(count?.getAttribute("aria-hidden")).toBe("true");
  });

  it("lets the label be overridden and marks a disabled meter", () => {
    const view = render(
      <SegmentedMeter total={5} segments={segments} label="Signups closed" disabled />,
    );
    expect(view.getByRole("img", { name: "Signups closed" })).toBeTruthy();
    expect(view.container.firstElementChild?.hasAttribute("data-disabled")).toBe(true);
  });

  it("cuts runs off at the total so they never overfill", () => {
    const { runs, filled, empty, over } = segmentedMeterRuns(8, segments);
    expect(runs.map((run) => run.drawn)).toEqual([2, 3, 3]);
    expect(runs.map((run) => run.fraction)).toEqual([0.25, 0.375, 0.375]);
    expect({ filled, empty, over }).toEqual({ filled: 10, empty: 0, over: 2 });
    expect(segmentedMeterRuns(20, segments).empty).toBe(10);
  });

  it("switches to proportional runs once cells get thinner than 3px", () => {
    expect(segmentedMeterLayout(40, "auto", 260)).toBe("cells");
    expect(segmentedMeterLayout(40, "auto", 119)).toBe("runs");
    expect(segmentedMeterLayout(40, "auto", 120)).toBe("cells");
    expect(segmentedMeterLayout(40, "auto")).toBe("cells");
    expect(segmentedMeterLayout(40, "runs", 400)).toBe("runs");
    expect(segmentedMeterLayout(40, "cells", 40)).toBe("cells");
    // The browser makes the same switch from the meter's own width.
    const view = render(<SegmentedMeter total={40} segments={segments} />);
    const root = view.container.firstElementChild as HTMLElement;
    expect(root.dataset.layout).toBe("auto");
    expect(root.style.getPropertyValue("--rush-meter-min-cell")).toBe("3px");
    expect(root.style.getPropertyValue("--rush-meter-total")).toBe("40");
    expect(styles).toContain("--rush-meter-cell: calc(100cqi / var(--rush-meter-total));");
    const gap = styles.replace(/\s+/g, " ");
    expect(gap).toContain(
      "--rush-meter-gap: clamp( clamp(0px, (var(--rush-meter-cell) - var(--rush-meter-min-cell)) * 1000, 1px), round(down, var(--rush-meter-cell) / 4, 1px), var(--rush-gap) );",
    );
  });
});

describe("checklist", () => {
  it("reads each state and keeps missing items from relying on colour", () => {
    const view = render(
      <Checklist legend>
        <ChecklistGroup title="Supplies" summary="1/3">
          <ChecklistItem state="done" detail="2">
            Water
          </ChecklistItem>
          <ChecklistItem state="partial" detail="ordered">
            Rope
          </ChecklistItem>
          <ChecklistItem state="missing" detail="Ask the kitchen" stateLabel="Still needed">
            Lantern
          </ChecklistItem>
        </ChecklistGroup>
      </Checklist>,
    );
    expect(view.getByRole("heading", { name: "Supplies" })).toBeTruthy();
    expect(view.getByRole("region", { name: "Supplies" })).toBeTruthy();
    const legend = view.getByRole("list", { name: "Legend" });
    expect(legend.textContent).toBe("DonePartialMissing");
    const items = view.getAllByRole("listitem").filter((item) => item.dataset.state);
    const rows = items.filter((item) => item.dataset.slot === "checklist-item");
    expect(rows.map((row) => row.querySelector(".sr-only")?.textContent)).toEqual([
      "Done: ",
      "Partial: ",
      "Still needed: ",
    ]);
    const marks = rows.map((row) => row.querySelector("svg"));
    expect(marks.every((mark) => mark?.getAttribute("aria-hidden") === "true")).toBe(true);
    expect(marks[0]?.querySelector("path")?.getAttribute("d")).toBe(
      "M2.75 8.25 6.25 11.75 13.25 3.5",
    );
    expect(marks[1]?.querySelector("path")?.getAttribute("d")).toBe("M3.5 8H12.5");
    expect(marks[2]?.querySelector("path")?.getAttribute("d")).toContain("M12.5 3.5");
    expect(styles).toMatch(
      /\.rush-checklist-item\[data-state="missing"\] \[data-slot="checklist-label"\] \{\s*text-decoration: line-through;/,
    );
  });

  it("keeps a single stack by default", () => {
    const view = render(
      <Checklist legend legendClassName="mb-2" footer="Two to go.">
        <ChecklistGroup title="Supplies">
          <ChecklistItem state="done">Water</ChecklistItem>
        </ChecklistGroup>
      </Checklist>,
    );
    const root = view.container.firstElementChild as HTMLElement;
    expect(root.dataset.slot).toBe("checklist");
    expect(root.hasAttribute("data-columns")).toBe(false);
    expect(root.classList.contains("flex-col")).toBe(true);
    expect([...root.children].map((child) => (child as HTMLElement).dataset.slot)).toEqual([
      "checklist-legend",
      "checklist-group",
      "checklist-footer",
    ]);
    expect(view.getByRole("list", { name: "Legend" }).classList.contains("mb-2")).toBe(true);
  });

  it("sets groups in columns that the legend and footer span", () => {
    const view = render(
      <Checklist legend columns={3} footer="Two to go." className="w-full">
        <ChecklistGroup title="Buffs">
          <ChecklistItem state="done">Fortitude</ChecklistItem>
        </ChecklistGroup>
        <ChecklistGroup title="Utility">
          <ChecklistItem state="missing">Curse removal</ChecklistItem>
        </ChecklistGroup>
      </Checklist>,
    );
    const root = view.container.firstElementChild as HTMLElement;
    expect(root.dataset.columns).toBe("3");
    expect(root.classList.contains("rush-checklist")).toBe(true);
    expect(root.classList.contains("w-full")).toBe(true);
    const grid = root.firstElementChild as HTMLElement;
    expect(grid.dataset.slot).toBe("checklist-columns");
    expect([...grid.children].map((child) => (child as HTMLElement).dataset.slot)).toEqual([
      "checklist-legend",
      "checklist-group",
      "checklist-group",
      "checklist-footer",
    ]);
    expect(styles).toMatch(/\.rush-checklist \{\s*container: rush-checklist \/ inline-size;/);
    expect(styles).toMatch(
      /> :is\(\[data-slot="checklist-legend"\], \[data-slot="checklist-footer"\]\) \{\s*grid-column: 1 \/ -1;/,
    );
    expect(styles).toMatch(
      /@container rush-checklist \(width >= 32rem\) \{\s*\.rush-checklist\[data-columns\] > \.rush-checklist-columns \{\s*--rush-checklist-columns: 2;/,
    );
    expect(styles).toMatch(
      /@container rush-checklist \(width >= 49rem\) \{\s*\.rush-checklist\[data-columns="3"\] > \.rush-checklist-columns \{\s*--rush-checklist-columns: 3;/,
    );
  });

  it("treats one column as the default stack", () => {
    const view = render(
      <Checklist columns={1}>
        <ChecklistGroup title="Supplies">
          <ChecklistItem state="done">Water</ChecklistItem>
        </ChecklistGroup>
      </Checklist>,
    );
    const root = view.container.firstElementChild as HTMLElement;
    expect(root.hasAttribute("data-columns")).toBe(false);
    expect(root.querySelector('[data-slot="checklist-columns"]')).toBeNull();
  });
});

describe("tally strip", () => {
  it("draws empty cells quietly and leaves zero counts out", () => {
    const view = render(
      <TallyStrip aria-label="Crew">
        <TallyCell
          accent="#0262c2"
          title="Navigators"
          counts={[
            { value: 2, label: "aboard" },
            { value: 0, label: "waiting" },
          ]}
        />
        <TallyCell title="Cooks" counts={[{ value: 0, label: "aboard" }]} />
      </TallyStrip>,
    );
    const [navigators, cooks] = view.getAllByRole("listitem");
    expect(navigators.textContent).toBe("Navigators2aboard");
    expect(navigators.hasAttribute("data-empty")).toBe(false);
    expect(cooks.hasAttribute("data-empty")).toBe(true);
    expect(
      view.getByRole("list", { name: "Crew" }).style.getPropertyValue("--rush-tally-count"),
    ).toBe("2");
  });

  it("says why an empty cell is empty, and still renders children", () => {
    const view = render(
      <TallyStrip aria-label="Crew">
        <TallyCell
          title="Navigators"
          counts={[{ value: 2, label: "aboard" }]}
          emptyLabel="Nobody signed up"
        />
        <TallyCell
          title="Cooks"
          counts={[{ value: 0, label: "aboard" }]}
          emptyLabel="Nobody signed up"
        />
        <TallyCell title="Pilots" empty emptyLabel={<em>Not needed</em>} />
        <TallyCell title="Gunners" counts={[]}>
          <span>Nobody yet</span>
        </TallyCell>
      </TallyStrip>,
    );
    const [navigators, cooks, pilots, gunners] = view.getAllByRole("listitem");
    expect(navigators.querySelector('[data-slot="tally-cell-empty"]')).toBeNull();
    expect(navigators.textContent).toBe("Navigators2aboard");
    expect(cooks.querySelector('[data-slot="tally-cell-empty"]')?.textContent).toBe(
      "Nobody signed up",
    );
    expect(pilots.querySelector("em")?.textContent).toBe("Not needed");
    expect(gunners.hasAttribute("data-empty")).toBe(true);
    expect(gunners.querySelector('[data-slot="tally-cell-empty"]')).toBeNull();
    expect(gunners.textContent).toBe("GunnersNobody yet");
  });

  it("shows a message when there are no cells", () => {
    const view = render(<TallyStrip empty="No crew yet." />);
    expect(view.getByText("No crew yet.")).toBeTruthy();
  });
});
