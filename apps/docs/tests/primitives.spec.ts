import { expect, type Locator, test } from "@playwright/test";
import { contrast, paint, token } from "./colour";

const root = "/docs/v0/components/";

test("selects and toggles settings by keyboard", async ({ page }) => {
  await page.goto(`${root}checkbox`);
  const email = page.getByRole("checkbox", { name: "Email updates" });
  await expect(email).toBeChecked();
  await email.press("Space");
  await expect(email).not.toBeChecked();
  await page.getByText("Push notifications").click();
  await expect(page.getByRole("checkbox", { name: "Push notifications" })).toBeChecked();
  await page.goto(`${root}radio-group`);
  await page.getByRole("radio", { name: "Weekly" }).press("ArrowDown");
  await expect(page.getByRole("radio", { name: "Monthly" })).toBeChecked();
  await page.goto(`${root}switch`);
  const toggle = page.getByRole("switch", { name: "Automatic backups" });
  await toggle.press("Space");
  await expect(toggle).not.toBeChecked();
});

test("selects a station and filters the menu", async ({ page }) => {
  await page.goto(`${root}select`);
  const station = page.locator("article").getByRole("combobox", { name: "Station" });
  await station.press("Space");
  await expect(page.getByRole("option", { name: "Bar" })).toBeVisible();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(station).toHaveText("Tables");
  await page.goto(`${root}combobox`);
  const item = page.getByRole("combobox", { name: "Menu item" });
  await item.fill("zzz");
  await expect(page.getByText("No matching items")).toBeVisible();
  await item.fill("latte");
  await expect(page.getByRole("option")).toHaveCount(1);
  await item.press("ArrowDown");
  await item.press("Enter");
  await expect(item).toHaveValue("Oat latte");
});

for (const [slug, trigger, role] of [
  ["dialog", "View order", "dialog"],
  ["alert-dialog", "Archive menu", "alertdialog"],
  ["sheet", "Menu filters", "dialog"],
  ["popover", "Allergens", "dialog"],
  ["dropdown-menu", "Schedule view", "menu"],
] as const) {
  test(`${slug} returns focus after Escape`, async ({ page }) => {
    await page.goto(root + slug);
    const button = page.getByRole("button", { name: trigger });
    await button.press("Enter");
    const popup = page.getByRole(role);
    await expect(popup).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(popup).toBeHidden();
    await expect(button).toBeFocused();
  });
}
test("confirms and restores an archive", async ({ page }) => {
  await page.goto(`${root}alert-dialog`);
  await page.getByText("Archive menu").click();
  await page.getByRole("button", { name: "Archive", exact: true }).click();
  await page.getByText("Restore menu").click();
  await expect(page.getByText("Archive menu")).toBeVisible();
});
test("changes what the schedule shows from the menu", async ({ page }) => {
  await page.goto(`${root}dropdown-menu`);
  await page.getByRole("button", { name: "Schedule view" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Open shifts" }).click();
  await expect(page.getByText("2 of 2 details shown")).toBeVisible();
});
test("opens a tooltip with an accessible description", async ({ page }) => {
  await page.goto(`${root}tooltip`);
  await page.getByRole("button", { name: "Save recipe" }).hover();
  await expect(page.getByRole("tooltip")).toHaveText("Add to favourites");
  await expect(page.getByRole("button", { name: "Save recipe" })).toHaveAccessibleDescription(
    "Add to favourites",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
});
test("renders separators and navigates between tabs", async ({ page }) => {
  await page.goto(`${root}separator`);
  await expect(page.getByRole("separator")).toHaveCSS("height", "1px");
  await page.goto(`${root}tabs`);
  await expect(page.locator('[data-slot="tabs"]').first()).toHaveCSS("flex-direction", "column");
  await page.getByRole("tab", { name: "Today" }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Tomorrow" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tabpanel", { name: "Tomorrow" })).toHaveText(
    "Jonas opens at 07:30.",
  );
});
test("compact navigation keeps example source on screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto(`${root}button`);
  await page.getByLabel("Browse components").selectOption({ label: "Combobox" });
  await expect(page).toHaveURL(`${root}combobox`);
  const preview = page.locator(".example").first();
  await preview.getByRole("button", { name: "Code", exact: true }).click();
  await expect(preview.locator("pre")).toContainText("ComboboxInput");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("opens sections by keyboard and honours reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${root}accordion`);
  const first = page.getByRole("button", { name: "Do I need to book a table?" });
  const next = page.getByRole("button", { name: "Can I bring my dog?" });
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await first.press("Tab");
  await expect(next).toBeFocused();
  await next.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("region", { name: "Can I bring my dog?" })).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await next.press("Space");
  await expect(next).toHaveAttribute("aria-expanded", "false");
  await page.goto(`${root}collapsible`);
  const items = page.getByRole("button", { name: "3 items" });
  await items.press("Space");
  await expect(page.getByText("Cheese scone")).toBeVisible();
  await items.press("Enter");
  await expect(page.getByText("Cheese scone")).toBeHidden();
});

test("fills the lead and turns the chevron of an open section", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${root}accordion`);
  const lead = await token(page, "lead");
  const plain = await token(page, "muted");
  const open = page.getByRole("button", { name: "Do I need to book a table?" });
  const closed = page.getByRole("button", { name: "Can I change my order?" });
  const tile = (header: Locator) => header.locator('[data-slot="accordion-lead"]');
  await expect(tile(open)).toHaveCSS("background-color", lead);
  await expect(open.locator("svg")).toHaveCSS("rotate", "180deg");
  await expect(tile(closed)).toHaveCSS("background-color", plain);
  await expect(closed.locator("svg")).toHaveCSS("rotate", "0deg");
  // A pressed header shrinks like every other button.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await closed.hover();
  await page.mouse.down();
  await expect(closed).toHaveCSS("transform", "matrix(0.975, 0, 0, 0.975, 0, 0)");
  await page.mouse.up();
  await expect(tile(closed)).toHaveCSS("background-color", lead);
  // The ring goes round both tiles.
  await open.focus();
  await page.keyboard.press("Tab");
  const focused = page.getByRole("button", { name: "Can I bring my dog?" });
  await expect(focused).toHaveCSS("outline-width", "3px");
  await expect(focused).toHaveCSS("outline-color", await token(page, "ink"));
  await expect(focused).toHaveCSS("outline-offset", "2px");

  await page.goto(`${root}collapsible`);
  const items = page.getByRole("button", { name: "3 items" });
  await expect(items.locator("svg")).toHaveCount(1);
  await items.click();
  await expect(items.locator('[data-slot="button-lead"]')).toHaveCSS("background-color", lead);
  await expect(items.locator("svg")).toHaveCSS("rotate", "180deg");
});

test("keeps a disabled section's header readable and the headers on the density", async ({
  page,
}) => {
  await page.goto(`${root}accordion`);
  const header = page.getByRole("button", { name: "Garden tables" });
  await expect(header).toBeDisabled();
  await expect(header).toHaveCSS("opacity", "1");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    const [text, tile] = await header
      .locator('[data-slot="accordion-label"]')
      .evaluate((el) => [getComputedStyle(el).color, getComputedStyle(el).backgroundColor]);
    const [a, b] = await paint(page, [text, tile]);
    expect(contrast(a, b), colorScheme).toBeGreaterThanOrEqual(4.5);
  }
  const first = page.getByRole("button", { name: "Do I need to book a table?" });
  expect((await first.boundingBox())?.height).toBe(44);
  await page.evaluate(() => {
    document.documentElement.dataset.rushDensity = "compact";
  });
  expect((await first.boundingBox())?.height).toBe(36);
});

test("draws keys as tiles in a tint of the text around them", async ({ page }) => {
  await page.goto(`${root}kbd`);
  const group = page.locator('.stage [data-slot="kbd-group"]').first();
  const keys = group.locator('[data-slot="kbd"]');
  await expect(keys.first()).toHaveCSS("border-top-width", "0px");
  const [command, letter] = [await keys.nth(0).boundingBox(), await keys.nth(1).boundingBox()];
  expect(Math.round((letter?.x ?? 0) - (command?.x ?? 0) - (command?.width ?? 0))).toBe(3);
  await page.getByRole("button", { name: "Edit order" }).click();
  const shortcut = page.getByRole("menuitem", { name: "Add another" }).locator('[data-slot="kbd"]');
  await expect(shortcut).toBeVisible();
  // The tint is see-through, so a key stands out on whatever tile it is on.
  const alpha = await shortcut.evaluate((el) => {
    const context = document.createElement("canvas").getContext("2d") as CanvasRenderingContext2D;
    context.fillStyle = getComputedStyle(el).backgroundColor;
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data[3] / 255;
  });
  expect(alpha).toBeCloseTo(0.15, 1);
});

test("moves each slider thumb independently and reports the new range", async ({ page }) => {
  await page.goto(`${root}slider`);
  const low = page.getByRole("slider", { name: "Shortest shift" });
  const high = page.getByRole("slider", { name: "Longest shift" });
  await low.press("ArrowRight");
  await expect(low).toHaveAttribute("aria-valuetext", "3 hours");
  await high.press("End");
  await expect(high).toHaveValue("12");
  await expect(page.getByText("3 to 12 h")).toBeVisible();
  await low.press("End");
  await expect(low).toHaveValue("11");
});

test("toggles saved state and navigates a group by keyboard", async ({ page }) => {
  await page.goto(`${root}toggle`);
  const save = page.getByRole("button", { name: "Save recipe" });
  await save.press("Space");
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await page.goto(`${root}toggle-group`);
  const drinks = page.getByRole("button", { name: "Drinks" });
  const bakery = page.getByRole("button", { name: "Bakery" });
  await drinks.press("ArrowRight");
  await expect(bakery).toBeFocused();
  await bakery.press("Space");
  await expect(bakery).toHaveAttribute("aria-pressed", "false");
  await expect(drinks).toHaveAttribute("aria-pressed", "true");
});

test("reports completed downloads and shows a stationary spinner under reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${root}progress`);
  const bar = page.getByRole("progressbar", { name: "Menu upload" });
  const step = page.getByRole("button", { name: "Advance" });
  await expect(bar).toHaveAttribute("aria-valuenow", "60");
  await step.click();
  await step.click();
  await expect(bar).toHaveAttribute("aria-valuenow", "100");
  await expect(step).toBeDisabled();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await page.goto(`${root}spinner`);
  await expect(page.locator(".rush-spinner-block")).toHaveCSS("animation-name", "none");
});

test("uses page links and browser history and preserves a versioned breadcrumb", async ({
  page,
}) => {
  await page.goto(`${root}pagination`);
  const pages = page.getByRole("navigation", { name: "Daily shifts" });
  await pages.getByRole("link", { name: "Next" }).click();
  await expect(pages.getByRole("link", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByText(/Jonas opens/)).toBeVisible();
  await page.goBack();
  await expect(pages.getByRole("link", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  await page.goto(`${root}breadcrumb`);
  const trail = page.getByRole("navigation", { name: "breadcrumb" });
  await expect(trail.locator('[aria-current="page"]')).toHaveText("Breadcrumb");
  // Separators are decorative dots, so the list announces only the three crumbs.
  await expect(trail.getByRole("listitem")).toHaveCount(3);
  const separators = trail.locator('[data-slot="breadcrumb-separator"]');
  await expect(separators).toHaveCount(2);
  for (const separator of await separators.all()) {
    await expect(separator).toHaveAttribute("aria-hidden", "true");
    await expect(separator.locator("svg[data-dot] circle")).toHaveCount(1);
  }
  await trail.getByRole("link", { name: "Components" }).click();
  await expect(page).toHaveURL(`${root}button`);
});

test("keeps the selected component in view and keyboard hints visible on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1100, height: 610 });
  await page.goto(`${root}kbd`);
  await expect(
    page.getByRole("navigation", { name: "Components" }).getByRole("link", { name: "Kbd" }),
  ).toBeInViewport();
  await page.setViewportSize({ width: 360, height: 740 });
  await expect(page.locator("article kbd").getByText("Ctrl")).toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("searchbox")).toBeVisible();
});

test("fills the current page with the lead and marks it with an ink edge", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(`${root}pagination`);
  const pages = page.getByRole("navigation", { name: "Daily shifts" });
  const current = pages.getByRole("link", { name: "Page 1" });
  const other = pages.getByRole("link", { name: "Page 2" });
  const fill = (link: typeof current) => link.locator('[data-slot="tile-mark"]');
  await expect(current).toHaveAttribute("aria-current", "page");
  await expect(fill(current)).toHaveCSS("scale", "1");
  await expect(fill(current)).toHaveCSS("background-color", await token(page, "lead"));
  await expect(fill(current)).toHaveCSS("box-shadow", /0px -3px 0px 0px inset/);
  await expect(current).toHaveCSS("color", await token(page, "on-lead"));
  await expect(fill(other)).toHaveCSS("scale", "0");
  await expect(other).toHaveCSS("background-color", await token(page, "muted"));
});

test("compact controls line up in a toolbar and fit a compact table row", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(`${root}table`);
  const toolbar = page.getByRole("search", { name: "Menu items" });
  const height = async (locator: Locator) => (await locator.boundingBox())?.height;
  for (const control of [
    toolbar.getByRole("searchbox", { name: "Find an item" }),
    toolbar.getByRole("combobox", { name: "Section" }),
    toolbar.getByRole("button", { name: "Today" }),
    toolbar.getByRole("button", { name: "Export" }),
  ]) {
    expect(await height(control)).toBe(36);
  }
  const table = page.getByRole("table", { name: "Menu items" });
  const row = table.getByRole("row", { name: /Porridge/ });
  for (const control of [
    row.getByRole("checkbox"),
    row.getByRole("switch"),
    row.getByRole("button", { name: "Add 10 to Porridge" }),
  ]) {
    expect(await height(control)).toBe(28);
  }
  expect(await height(row)).toBe(36);

  // The toolbar filters the rows, and the header checkbox follows the rows on screen.
  await toolbar.getByRole("combobox", { name: "Section" }).click();
  const option = page.getByRole("option", { name: "Bakery" });
  await expect.poll(() => height(option)).toBe(32);
  await option.click();
  await expect(table.getByRole("row")).toHaveCount(3);
  await table.getByRole("checkbox", { name: "Select every item shown" }).click();
  await expect(page.getByText("2 of 2 selected")).toBeVisible();
  await expect(table.getByRole("row", { name: /Cheese scone/ })).toHaveAttribute(
    "data-state",
    "selected",
  );
  await toolbar.getByRole("searchbox").fill("nowhere");
  await expect(table.getByText(/No items match/)).toBeVisible();
});

test("reads a slot's title and subtitle apart and colours its title", async ({ page }) => {
  await page.goto(`${root}slot-grid`);
  const ilsa = page.getByRole("checkbox", { name: /^Ilsa Marrow, Striker\b/ });
  await expect(ilsa).toBeChecked();
  const title = page.locator('[data-slot="slot-title"][class*="text-(--member)"]', {
    hasText: "Bram Holt",
  });
  await expect(title).toHaveClass(/text-\(--member\)/);
  const color = await title.evaluate((el) => getComputedStyle(el).color);
  const slot = page.locator('[data-slot="slot"]').filter({ has: title });
  await expect(slot.locator('[data-slot="slot-media"]')).toHaveCSS("background-color", color);
});

for (const colorScheme of ["light", "dark"] as const)
  test(`keeps icons readable on data colours in ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    for (const [slug, slot, tile] of [
      ["slot-grid", "slot", "slot-media"],
      ["tally-strip", "tally-cell", "tally-cell-media"],
    ]) {
      await page.goto(`${root}${slug}`);
      const icons = page.locator(
        `[data-slot="${slot}"][data-accent] > [data-slot="${tile}"] > svg`,
      );
      expect(await icons.count()).toBeGreaterThan(5);
      const pairs = await icons.evaluateAll((all) =>
        all.map((icon) => [
          getComputedStyle(icon).color,
          getComputedStyle(icon.parentElement as Element).backgroundColor,
        ]),
      );
      for (const pair of pairs) {
        const [ink, fill] = await paint(page, pair);
        expect(contrast(ink, fill)).toBeGreaterThan(4.5);
      }
    }
  });

test("fills and checks the last tile of a chosen slot", async ({ page }) => {
  await page.goto(`${root}slot-grid`);
  const input = page.getByRole("checkbox", { name: /^Bram Holt, Guardian\b/ });
  const slot = page.locator('[data-slot="slot"]').filter({ has: input });
  const check = slot.locator('[data-slot="slot-check"]');
  const drawn = () =>
    check
      .locator("path")
      .evaluate((el) => Number.parseFloat(getComputedStyle(el).strokeDashoffset));
  await expect(input).not.toBeChecked();
  await expect(check).toHaveCSS("box-shadow", /inset/);
  expect(await drawn()).toBeGreaterThan(0);
  await slot.click();
  await expect(input).toBeChecked();
  await page.mouse.move(0, 0);
  await expect(check).toHaveCSS("background-color", await token(page, "lead"));
  await expect(check).toHaveCSS("box-shadow", "none");
  await expect.poll(drawn).toBe(0);
  // Keyboard focus rings the whole slot in ink.
  await expect(slot).toHaveCSS("outline-style", "none");
  await input.press("Space");
  await expect(input).not.toBeChecked();
  await expect(slot).toHaveCSS("outline-style", "solid");
  await expect(slot).toHaveCSS("outline-width", "3px");
  await expect(slot).toHaveCSS("outline-color", await token(page, "ink"));
});

test("fills today's date and leaves its content on a plain tile", async ({ page }) => {
  await page.goto(`${root}date-strip`);
  const lead = await token(page, "lead");
  const strip = page.locator('[data-slot="date-strip"]').first();
  const days = strip.locator(".rush-date-strip-day");
  await expect(strip.locator("[data-today]")).toHaveCount(1);
  const today = strip.locator("[data-today]");
  const date = today.locator(".rush-date-strip-date");
  await expect(date).toHaveCSS("background-color", lead);
  await expect(date).toHaveCSS("box-shadow", /0px -4px 0px 0px inset/);
  await expect(today.locator(".rush-date-strip-content")).not.toHaveCSS("background-color", lead);
  // A day with nothing on it is one tile, as tall as the others in its row.
  const empty = strip.locator(".rush-date-strip-day[data-empty]").first();
  await expect(empty.locator("> :visible:not(.sr-only)")).toHaveCount(1);
  const height = async (locator: Locator) => (await locator.boundingBox())?.height;
  expect(await height(empty.locator(".rush-date-strip-date"))).toBe(await height(days.first()));
  await page.goto(`${root}day-ledger`);
  const rail = page.locator("[data-today] > .rush-day-rail").first();
  await expect(rail).toHaveCSS("background-color", lead);
  await expect(rail).toHaveCSS("box-shadow", /4px 0px 0px 0px inset/);
  await expect(rail).toContainText("Today");
});

test("steps rosters and schedules down with the density", async ({ page }) => {
  const height = async (locator: Locator) => Math.round((await locator.boundingBox())?.height ?? 0);
  const sizes = async () => {
    await page.goto(`${root}slot-grid`);
    const slot = await height(page.locator('[data-slot="open-slot"]').first());
    await page.goto(`${root}checklist`);
    const mark = page
      .locator('[data-slot="checklist-item"] > [data-slot="checklist-mark"]')
      .first();
    const row = await height(mark);
    await page.goto(`${root}segmented-meter`);
    return [slot, row, await height(page.locator(".rush-meter-track").first())];
  };
  expect(await sizes()).toEqual([52, 32, 10]);
  await page.evaluate(() =>
    localStorage.setItem(
      "rushui-appearance",
      JSON.stringify({
        theme: "pine",
        corners: "sharp",
        density: "compact",
        ink: "#10201b",
        lead: "#1b6a4e",
      }),
    ),
  );
  expect(await sizes()).toEqual([44, 28, 8]);
});

test("draws a meter as blocks that fill the bar", async ({ page }) => {
  await page.goto(`${root}segmented-meter`);
  const track = page.locator(".rush-meter-track").first();
  const parts = await track.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const gap = (part: Element) =>
      Number.parseFloat(getComputedStyle(part).marginInlineEnd) || undefined;
    const last = el.lastElementChild as Element;
    return {
      // The last block's gap hangs past the end, so the block itself ends there.
      end: Math.round(last.getBoundingClientRect().right - box.right + (gap(last) ?? 0)),
      gap: gap(last),
      color: getComputedStyle(last).backgroundColor,
      mask: getComputedStyle(last).maskImage,
    };
  });
  expect(parts.end).toBe(0);
  expect(parts.gap).toBe(-3);
  expect(parts.color).not.toBe("rgba(0, 0, 0, 0)");
  expect(parts.mask).toContain("repeating-linear-gradient");
});

test("sets checklist groups side by side when there is room", async ({ page }) => {
  const tops = () =>
    page
      .locator('[data-slot="checklist"][data-columns="3"] [data-slot="checklist-group"]')
      .evaluateAll((groups) =>
        groups.map((group) => Math.round(group.getBoundingClientRect().top)),
      );
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${root}checklist`);
  const columns = page.locator('[data-slot="checklist-columns"]');
  const legend = columns.locator('[data-slot="checklist-legend"]');
  const footer = columns.locator('[data-slot="checklist-footer"]');
  const width = async (locator: typeof columns) =>
    Math.round((await locator.boundingBox())?.width ?? 0);
  const groups = await tops();
  expect(new Set(groups).size).toBe(1);
  expect(await width(legend)).toBe(await width(columns));
  expect(await width(footer)).toBe(await width(columns));
  await page.setViewportSize({ width: 390, height: 900 });
  const stacked = await tops();
  expect(new Set(stacked).size).toBe(3);
  expect(await width(footer)).toBe(await width(columns));
});

test("captions the date strip on one line, stacking when narrow", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${root}date-strip`);
  const strip = page.locator('[data-slot="date-strip"]').first();
  const caption = strip.locator('[data-slot="date-strip-caption"]');
  const start = caption.locator('[data-slot="date-strip-caption-start"]');
  const end = caption.locator('[data-slot="date-strip-caption-end"]');
  await expect(start).toHaveText("Days follow the guild's time zone (Europe/Oslo).");
  await expect(end).toHaveText("11 in the next two weeks, 1 cancelled.");
  await expect(caption).toHaveCSS("font-size", "12px");
  // The gaps between days count towards the width: every row is full and fits.
  const rows = await strip.locator("ol").evaluate((list) => {
    const tops = [...list.children].map((cell) => Math.round(cell.getBoundingClientRect().top));
    const last = list.lastElementChild?.getBoundingClientRect().right ?? 0;
    return {
      counts: [...new Set(tops)].map((top) => tops.filter((t) => t === top).length),
      overflow: list.scrollWidth - list.clientWidth,
      gap: Math.round(list.getBoundingClientRect().right - last),
    };
  });
  expect([[14], [7, 7]]).toContainEqual(rows.counts);
  expect(rows.overflow).toBe(0);
  expect(rows.gap).toBe(0);
  const box = async (locator: typeof caption) =>
    (await locator.boundingBox()) ?? { x: 0, y: 0, width: 0, height: 0 };
  let [s, e, c] = [await box(start), await box(end), await box(caption)];
  expect(Math.round(s.y)).toBe(Math.round(e.y));
  expect(Math.round(s.x)).toBe(Math.round(c.x));
  expect(Math.round(e.x + e.width)).toBe(Math.round(c.x + c.width));
  const list = await box(strip.locator("ol"));
  expect(c.y).toBeGreaterThanOrEqual(list.y + list.height);
  await page.setViewportSize({ width: 390, height: 900 });
  [s, e, c] = [await box(start), await box(end), await box(caption)];
  expect(e.y).toBeGreaterThan(s.y);
  expect(Math.round(e.x)).toBe(Math.round(c.x));
});

test("says why an empty tally cell is empty", async ({ page }) => {
  await page.goto(`${root}tally-strip`);
  const warlock = page.getByRole("listitem").filter({ hasText: "Warlock" });
  await expect(warlock).toHaveAttribute("data-empty", "");
  await expect(warlock.locator('[data-slot="tally-cell-empty"]')).toHaveText("Nobody signed up");
  const druid = page.getByRole("listitem").filter({ hasText: "Druid" });
  await expect(druid.locator('[data-slot="tally-cell-empty"]')).toHaveCount(0);
});

test("density sets every control, and open lists follow the page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1000 });
  const height = async (locator: Locator) => (await locator.boundingBox())?.height;
  const sizes = {
    comfortable: { control: 44, field: 56, option: 40, box: 32, row: 44 },
    compact: { control: 36, field: 48, option: 32, box: 28, row: 36 },
  };

  // One page can hold both. A list opens elsewhere in the page, so it sets its own.
  await page.goto("/docs/v0/theming");
  for (const [density, size] of Object.entries(sizes)) {
    const part = page.getByRole("region", { name: density });
    expect(await height(part.getByRole("button", { name: "Add shift" })), density).toBe(
      size.control,
    );
    expect(await height(part.getByRole("button", { name: "Clear" }))).toBe(size.control);
    expect(await height(part.getByRole("textbox", { name: "Start time" }))).toBe(size.field);
    expect(await height(part.getByRole("checkbox"))).toBe(size.box);
    const station = part.getByRole("combobox", { name: "Station" });
    expect(await height(station)).toBe(size.field);
    await station.click();
    await expect.poll(() => height(page.getByRole("option", { name: "Tables" }))).toBe(size.option);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("option")).toHaveCount(0);
  }

  // Set on the root, it reaches every control and list that has no density of its own.
  await page.locator(".studio").getByRole("button", { name: "Compact" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-rush-density", "compact");
  for (const [density, size] of Object.entries(sizes).reverse()) {
    if (density === "comfortable") {
      await page.goto("/docs/v0/theming");
      await page.locator(".studio").getByRole("button", { name: "Comfortable" }).click();
    }
    await page.goto(`${root}dropdown-menu`);
    await page.getByRole("button", { name: "Booking actions" }).click();
    const item = page.getByRole("menuitem", { name: "Show receipt" });
    await expect.poll(() => height(item), density).toBe(size.option);
    await page.goto(`${root}combobox`);
    await page.getByRole("button", { name: "Show options" }).first().click();
    await expect
      .poll(() => height(page.getByRole("option", { name: "Flat white" })), density)
      .toBe(size.option);
    await page.goto(`${root}table`);
    const shifts = page.locator("article table").first();
    expect(await height(shifts.getByRole("row", { name: /Maja/ })), density).toBe(size.row);
  }
});
