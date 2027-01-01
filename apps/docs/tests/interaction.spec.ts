import { expect, type Locator, test } from "@playwright/test";
import { background, contrast, paint, token } from "./colour";

// Controls are flat tiles. Only overlays cast a shadow, so any visible layer that is not
// inset counts as an outer one.
const outerShadow = (locator: Locator) =>
  locator.evaluate((el) =>
    getComputedStyle(el)
      .boxShadow.split(/,(?![^(]*\))/)
      .some(
        (layer) =>
          layer.trim() !== "none" &&
          !layer.includes("inset") &&
          !/rgba\([^)]*,\s*0\)|transparent/.test(layer),
      ),
  );

/** The lead fill inside a toggle or page link. */
const mark = (locator: Locator) => locator.locator('[data-slot="tile-mark"]');

// Fields round every corner with the radius token; nothing is bevelled.
async function expectRounded(locator: Locator, radius: string) {
  const corner = await locator.evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      radii: [
        style.borderTopLeftRadius,
        style.borderTopRightRadius,
        style.borderBottomRightRadius,
        style.borderBottomLeftRadius,
      ],
      shape: style.getPropertyValue("corner-top-left-shape"),
    };
  });
  expect(corner.radii).toEqual([radius, radius, radius, radius]);
  expect(["", "round", "superellipse(1)"]).toContain(corner.shape);
}

/** Tiles draw keyboard focus as a 3px ink outline, 2px outside their edge. */
async function expectTileRing(locator: Locator, ink: string) {
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-width", "3px");
  await expect(locator).toHaveCSS("outline-offset", "2px");
  await expect(locator).toHaveCSS("outline-color", ink);
}

test("keyboard focus is an ink ring: outside a tile, inside a field", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const preview = page.locator(".studio-preview");
  const controls = [
    preview.getByRole("tab", { name: "Workspace", exact: true }),
    preview.getByRole("textbox"),
    preview.getByRole("switch"),
    preview.getByRole("slider", { name: "Local storage limit" }),
    preview.getByRole("checkbox"),
    preview.getByRole("button", { name: "Save changes" }),
    preview.getByRole("button", { name: "Cancel" }),
  ];
  const surfaceOf = (control: Locator) =>
    control.locator('xpath=ancestor-or-self::*[contains(@class,"rush-control")][1]');
  for (const [mode, theme] of [
    ["Light", "Pine"],
    ["Dark", "Ice"],
  ]) {
    await page.getByRole("button", { name: mode, exact: true }).click();
    await page.locator(".controls").getByRole("button", { name: theme, exact: true }).click();
    await expect(page.locator("html")).toHaveClass(new RegExp(mode.toLowerCase()));
    const ink = await token(page, "ink");
    // The ring never uses the lead, which marks state.
    expect(ink).not.toBe(await token(page, "lead"));
    await page.keyboard.press("Tab");
    for (const control of controls) {
      await control.focus();
      const surface = surfaceOf(control);
      const className = (await surface.getAttribute("class")) ?? "";
      if (className.includes("rush-input")) {
        await expect(surface).toHaveCSS("outline-style", "none");
        await expect(surface).toHaveCSS("box-shadow", `${ink} 0px 0px 0px 3px inset`);
      } else {
        await expectTileRing(surface, ink);
      }
      expect(await outerShadow(surface)).toBe(false);
    }
  }
  await page.emulateMedia({ forcedColors: "active" });
  for (const control of controls) {
    await control.focus();
    await expect(surfaceOf(control)).toHaveCSS("outline-style", "solid");
  }
});

test("a pointer click leaves no focus ring on a tile", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const cancel = page.locator(".studio-preview").getByRole("button", { name: "Cancel" });
  await cancel.click();
  await expect(cancel).toBeFocused();
  await expect(cancel).toHaveCSS("outline-style", "none");
});

test("pointer and keyboard activation share the same brief motion", async ({ page }) => {
  await page.goto("/docs/v0/components/button");
  const article = page.locator("article");
  // Every button shrinks by the same amount while pressed, whether it has a lead or not.
  // The lead grows to the button's edges on hover, and pressing leaves it alone.
  const save = article.getByRole("button", { name: "Confirm booking" });
  const label = save.locator('[data-slot="button-label"]');
  const lead = save.locator('[data-slot="button-lead"]');
  const cut = async (tile: Locator) => {
    const value = await tile.evaluate((el) => getComputedStyle(el).clipPath);
    return value.replace(/ round.*/, ")").replace("0% 0px", "0px");
  };
  const atRest = "inset(calc(50% - 18px) 4px)";
  const grown = "inset(calc(50% - 22px) 0px)";
  await expect.poll(() => cut(lead)).toBe(atRest);
  await expect(lead).toHaveCSS("transition-duration", "0.22s, 0.12s");
  await save.hover();
  await expect.poll(() => cut(label)).toBe("inset(0px 1px 0px 0px)");
  await expect.poll(() => cut(lead)).toBe(grown);
  await page.mouse.down();
  await expect(save).toHaveCSS("transform", "matrix(0.975, 0, 0, 0.975, 0, 0)");
  await expect(save).toHaveCSS("transition-duration", "0.09s");
  expect(await cut(lead)).toBe(grown);
  await page.mouse.up();
  await page.mouse.move(0, 0);
  await expect.poll(() => cut(lead)).toBe(atRest);
  await save.focus();
  await page.keyboard.down("Space");
  await expect(save).toHaveCSS("transform", "matrix(0.975, 0, 0, 0.975, 0, 0)");
  await page.keyboard.up("Space");
  await expect(save).toHaveCSS("transform", "none");
  const button = article.getByRole("button", { name: "Primary", exact: true });
  await button.hover();
  await page.mouse.down();
  await expect(button).toHaveCSS("transition-duration", "0.09s");
  await expect(button).toHaveCSS("transform", /0.975/);
  await page.mouse.up();
  // The press settles in 180ms; fills ease in 120ms. The focus ring never moves.
  await expect(button).toHaveCSS("transition-duration", "0.18s, 0.12s, 0.12s, 0.12s");
  await expect(button).not.toHaveCSS("transition-property", /box-shadow|outline/);
  await button.focus();
  await page.keyboard.down("Space");
  await expect(button).toHaveCSS("transform", /0.975/);
  await page.keyboard.up("Space");
  await expect(button).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(label).toHaveCSS("transition-duration", "0s");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/theming");
  const preview = page.locator(".studio-preview");
  const toggle = preview.getByRole("switch");
  const thumb = toggle.locator('[data-slot="switch-thumb"]');
  await toggle.click();
  await expect(thumb).toHaveCSS("transition-duration", "0.22s, 0.22s, 0.12s");
  await toggle.press("Space");
  await expect(toggle).toBeChecked();
  await expect(thumb).toHaveCSS("transition-duration", "0.22s, 0.22s, 0.12s");
  // The check is drawn along its path: drawn on, then erased faster.
  const checkbox = preview.getByRole("checkbox", { name: "Download on Wi-Fi only" });
  const path = checkbox.locator(".rush-check-path");
  await expect(path).toHaveCSS("transition-property", "stroke-dashoffset");
  await checkbox.press("Space");
  await expect(checkbox).not.toBeChecked();
  await expect(path).toHaveCSS("transition-duration", "0.09s");
  await expect(path).toHaveCSS("stroke-dashoffset", "1px");
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(path).toHaveCSS("transition-duration", "0.2s");
  await expect(path).toHaveCSS("stroke-dashoffset", "0px");
  await checkbox.press("Space");
  await expect(checkbox).not.toBeChecked();
  const indicator = preview.locator('[data-slot="tabs-indicator"]');
  const sharing = preview.getByRole("tab", { name: "Sharing" });
  await sharing.click();
  await expect(indicator).toHaveCSS("transition-duration", "0.22s");
  await sharing.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(indicator).toHaveCSS("transition-duration", "0.22s");
  await expect(checkbox).not.toBeChecked();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(path).toHaveCSS("transition-duration", "0s");
  await expect(indicator).toHaveCSS("transition-duration", "0s");
});

test("a toggle fills and empties on both pointer and keyboard input", async ({ page }) => {
  await page.goto("/docs/v0/components/toggle");
  const toggle = page.getByRole("button", { name: "Save recipe" });
  const fill = mark(toggle);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(fill).toHaveCSS("scale", "0");
  await expect(fill).toHaveCSS("background-color", await token(page, "lead"));
  // An ink edge keeps the state clear on a pale lead.
  await expect(fill).toHaveCSS("box-shadow", /0px -4px 0px 0px inset/);
  await expect(fill).toHaveCSS("transition-property", "scale");
  await expect(fill).toHaveCSS("transition-duration", "0.15s");
  for (const press of [() => toggle.click(), () => toggle.press("Space")]) {
    await press();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(fill).toHaveCSS("scale", "1");
    await expect(toggle).toHaveCSS("color", await token(page, "on-lead"));
    await press();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(fill).toHaveCSS("scale", "0");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await toggle.press("Space");
  await expect(fill).toHaveCSS("scale", "1");
  await expect(fill).toHaveCSS("transition-duration", "0s");
});

test("switching a control off clears its state mark without moving focus", async ({ page }) => {
  for (const [slug, role, name] of [
    ["toggle", "button", "Save recipe"],
    ["toggle-group", "button", "Lunch"],
    ["switch", "switch", "Automatic backups"],
    ["checkbox", "checkbox", "Push notifications"],
  ] as const) {
    await page.goto(`/docs/v0/components/${slug}`);
    const toggle = page.getByRole(role, { name });
    const tile = role === "button";
    const state = tile ? "aria-pressed" : "aria-checked";
    // A toggle fills from its centre. A checkbox and a switch take the lead themselves.
    const lead = await token(page, "lead");
    const marked = async (on: boolean) => {
      if (tile) await expect(mark(toggle)).toHaveCSS("scale", on ? "1" : "0");
      else if (on) await expect(toggle).toHaveCSS("background-color", lead);
      else await expect(toggle).not.toHaveCSS("background-color", lead);
      expect(await outerShadow(toggle)).toBe(false);
    };
    if (!tile) await toggle.uncheck();
    await toggle.click();
    await expect(toggle).toHaveAttribute(state, "true");
    await marked(true);
    await toggle.click();
    await expect(toggle).toHaveAttribute(state, "false");
    await expect(toggle).toBeFocused();
    await marked(false);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await toggle.press("Space");
    await expect(toggle).toHaveAttribute(state, "true");
    await marked(true);
    await toggle.press("Space");
    await expect(toggle).toHaveAttribute(state, "false");
    await expect(toggle).toBeFocused();
    await expectTileRing(toggle, await token(page, "ink"));
    await marked(false);
    if (tile) await expect(mark(toggle)).toHaveCSS("transition-duration", "0s");
    await page.emulateMedia({ forcedColors: "active" });
    await expect(toggle).toHaveCSS("outline-style", "solid");
    await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "none" });
  }
});

test("a radio option rings its whole row and fills its lead once selected", async ({ page }) => {
  await page.goto("/docs/v0/components/radio-group");
  const daily = page.getByRole("radio", { name: "Daily" });
  const row = page.locator(".rush-choice").filter({ hasText: "Daily" });
  const mark = daily.locator('[data-slot="radio-group-indicator"]');
  const dot = daily.locator(".rush-radio-dot");
  await page.keyboard.press("Tab");
  await daily.focus();
  await expect(daily).not.toBeChecked();
  // One ring, around both tiles.
  await expectTileRing(row, await token(page, "ink"));
  await expect(daily).toHaveCSS("outline-style", "none");
  await expect(mark).toHaveCSS("scale", "0");
  await expect(mark).toHaveCSS("transition-property", "scale");
  await daily.press("Space");
  await expect(daily).toBeChecked();
  await expect(mark).toHaveCSS("scale", "1");
  await expect(mark).toHaveCSS("background-color", await token(page, "lead"));
  await expect(dot).toHaveCSS("background-color", await token(page, "on-lead"));
  expect(await outerShadow(daily)).toBe(false);
});

test("a disabled option keeps its reason readable", async ({ page }) => {
  await page.goto("/docs/v0/components/radio-group");
  const row = page.locator(".rush-choice:has([data-disabled])").first();
  const [text, tile] = await row.locator(".rush-choice-body").evaluate((el) => {
    const style = getComputedStyle(el);
    return [style.color, style.backgroundColor];
  });
  await expect(row.locator(".rush-choice-body")).toHaveCSS("opacity", "1");
  const [a, b] = await paint(page, [text, tile]);
  expect(contrast(a, b)).toBeGreaterThanOrEqual(4.5);
});

test("workspace changes are reversible with reduced motion on a compact screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  await page.goto("/docs/v0/theming");
  const preview = page.locator(".studio-preview");
  const name = preview.getByRole("textbox");
  await name.fill("North");
  await preview.getByRole("slider").press("ArrowRight");
  await expect(preview.getByText("40 GB")).toBeVisible();
  await preview.getByRole("button", { name: "Save changes" }).click();
  await name.fill("South");
  await preview.getByRole("switch").click();
  await expect(preview.getByRole("checkbox")).toBeDisabled();
  await expect(preview.getByRole("slider")).toBeDisabled();
  await preview.getByRole("button", { name: "Cancel" }).click();
  await expect(name).toHaveValue("North");
  await expect(preview.getByRole("checkbox")).toBeEnabled();
  await expect(preview.getByRole("switch")).toBeChecked();
  await expect(preview.getByText("40 GB")).toBeVisible();
  const moving = await preview
    .locator("*")
    .evaluateAll((nodes) =>
      nodes
        .filter((el) => getComputedStyle(el).transitionDuration !== "0s")
        .map((el) => el.getAttribute("data-slot")),
    );
  expect(moving).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("textarea takes the field ring, with a solid high-contrast fallback", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/docs/v0/components/textarea");
  await expect(page.locator("html")).toHaveClass(/dark/);
  const notes = page.getByRole("textbox", { name: "Shift notes" });
  const ring = `${await token(page, "ink")} 0px 0px 0px 3px inset`;
  await notes.click();
  await expect(notes).toHaveCSS("outline-style", "none");
  await expect(notes).toHaveCSS("box-shadow", ring);
  await expectRounded(notes, "3px");
  await notes.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(notes).toBeFocused();
  await expect(notes).toHaveCSS("box-shadow", ring);
  await page.emulateMedia({ forcedColors: "active" });
  await expect(notes).toHaveCSS("outline-style", "solid");
});

test("fields share one focus ring, with a solid high-contrast alternative", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  for (const [slug, slot] of [
    ["input", "input"],
    ["combobox", "combobox-input"],
    ["select", "select-trigger"],
  ]) {
    await page.goto(`/docs/v0/components/${slug}`);
    await expect(page.locator("html")).toHaveClass(/dark/);
    const field = page.locator(`article [data-slot="${slot}"]`).first();
    // A select's trigger holds two tiles, and the ring sits in its body.
    const body = slug === "select" ? field.locator(".rush-select-body") : field;
    await page.keyboard.press("Tab");
    await field.focus();
    await expectRounded(body, "3px");
    await expect(body).toHaveCSS("box-shadow", `${await token(page, "ink")} 0px 0px 0px 3px inset`);
    await expect(field).toHaveCSS("outline-style", "none");
    await page.emulateMedia({ forcedColors: "active" });
    await expect(field).toHaveCSS("outline-style", "solid");
    await page.emulateMedia({ forcedColors: "none" });
  }
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  const popup = page.locator('[data-slot="select-content"]');
  await expectRounded(popup, "4px");
  await expect(popup).toHaveCSS("transition-duration", "0.18s, 0.18s");
  const row = popup.locator("[data-highlighted]");
  await expect(row).toHaveCSS("outline-style", "none");
  await expect(row).toHaveCSS("box-shadow", "none");
  await page.emulateMedia({ forcedColors: "active" });
  await expect(row).toHaveCSS("outline-style", "solid");
});

test("hovered options and menu rows darken without using the lead", async ({ page }) => {
  for (const [slug, trigger, label] of [
    ["combobox", "Show options", "Flat white"],
    ["select", "Station", "Kitchen"],
    ["dropdown-menu", "Schedule view", "Open shifts"],
  ]) {
    await page.goto(`/docs/v0/components/${slug}`);
    await page
      .locator("article")
      .getByRole(slug === "select" ? "combobox" : "button", { name: trigger })
      .first()
      .click();
    const item = page.locator(".rush-option").filter({ hasText: label });
    const tile = item.locator(".rush-option-body");
    const rest = await background(tile);
    await item.hover();
    await expect(item).toHaveAttribute("data-highlighted", "");
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
      expect(await background(tile)).not.toBe(rest);
      expect(await background(tile)).not.toBe(await token(page, "lead"));
      await expect(item).toHaveCSS("box-shadow", "none");
      await expect(item).toHaveCSS("outline-style", "none");
    }
  }
});

test("a combobox's button has its own name beside the field's", async ({ page }) => {
  await page.goto("/docs/v0/components/combobox");
  const field = page.locator('article [data-slot="field"]').first();
  await expect(field.getByRole("combobox", { name: "Menu item" })).toHaveCount(1);
  await expect(field.getByRole("button")).toHaveAccessibleName("Show options");
});

test("a switch reads as on or off without its colour in every theme", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const control = page.getByRole("switch", { name: "Available offline" });
  const thumb = control.locator('[data-slot="switch-thumb"]');
  const at = async () => {
    const [track, block] = [await control.boundingBox(), await thumb.boundingBox()];
    if (!track || !block) throw new Error("The switch is not on screen");
    return Math.round(block.x + block.width / 2 - track.x - track.width / 2);
  };
  for (const mode of ["Light", "Dark"]) {
    await page.getByRole("button", { name: mode, exact: true }).click();
    await expect(page.locator("html")).toHaveClass(new RegExp(mode.toLowerCase()));
    for (const theme of ["Pine", "Ice"]) {
      await page.locator(".controls").getByRole("button", { name: theme, exact: true }).click();
      // Off is a grey block at the start of an outlined track. It is quieter than the ink, but
      // the block and the outline still stand out from the track and the page.
      await control.uncheck();
      await page.mouse.move(0, 0);
      await expect.poll(at).toBe(-12);
      await expect(control).toHaveCSS("box-shadow", /0px 0px 0px 2px inset/);
      await expect(control).toHaveCSS("background-color", await token(page, "muted"));
      await expect(thumb).not.toHaveCSS("background-color", await token(page, "input"));
      const [block, track, ground, ink] = await paint(page, [
        await background(thumb),
        await background(control),
        await token(page, "background"),
        await token(page, "ink"),
      ]);
      expect(contrast(block, track)).toBeGreaterThanOrEqual(3);
      expect(contrast(block, ground)).toBeGreaterThanOrEqual(3);
      expect(contrast(block, ink)).toBeGreaterThanOrEqual(2);
      // On, the lead fills the track and the block moves to the far end.
      await control.check();
      await expect.poll(at).toBe(12);
      await expect(control).toHaveCSS("background-color", await token(page, "lead"));
      const [on, lead] = await paint(page, [await background(thumb), await background(control)]);
      expect(contrast(on, lead)).toBeGreaterThanOrEqual(4.5);
    }
  }
});

/** The bar of a line tab list against its selected tab, in whole pixels. */
const lineBar = (list: Locator) =>
  list.evaluate((el) => {
    const bar = (
      el.querySelector('[data-slot="tabs-indicator"]') as Element
    ).getBoundingClientRect();
    const tab = (el.querySelector("[data-active]") as Element).getBoundingClientRect();
    const near = (a: number, b: number) => Math.abs(a - b) < 1;
    return {
      size: [Math.round(bar.width), Math.round(bar.height)],
      fills: [near(bar.width, tab.width), near(bar.height, tab.height)],
      edges: {
        left: near(bar.left, tab.left),
        right: near(bar.right, tab.right),
        top: near(bar.top, tab.top),
        bottom: near(bar.bottom, tab.bottom),
      },
    };
  });

test("line tabs slide an ink bar under the whole label and take the tile focus outline", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/tabs");
  const list = page.getByRole("tablist", { name: "Café" });
  const menu = list.getByRole("tab", { name: "Menu" });
  const shifts = list.getByRole("tab", { name: "Weekly shifts" });
  const indicator = list.locator('[data-slot="tabs-indicator"]');
  const ink = await token(page, "ink");
  await shifts.click();
  await expect(shifts).toHaveCSS("color", ink);
  await expect(menu).toHaveCSS("color", await token(page, "secondary"));
  await expect(shifts).toHaveCSS("outline-style", "none");
  await expect(indicator).toHaveCSS("background-color", ink);
  await expect(indicator).toHaveCSS("transition-duration", "0.22s");
  await expect
    .poll(() => lineBar(list))
    .toMatchObject({ fills: [true, false], edges: { left: true, right: true, bottom: true } });
  expect((await lineBar(list)).size[1]).toBe(4);
  // Focus moves without selecting, and the bar stays under the selected tab.
  await shifts.press("ArrowRight");
  await expect(menu).toBeFocused();
  await expectTileRing(menu, ink);
  await expect(indicator).toBeVisible();
  expect(await menu.evaluate((el) => getComputedStyle(el, "::after").content)).toBe("none");
  expect((await lineBar(list)).edges.right).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(indicator).toHaveCSS("transition-duration", "0s");
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-selected", "true");
  await expect.poll(async () => (await lineBar(list)).edges.left).toBe(true);
  await page.emulateMedia({ forcedColors: "active" });
  await expect(menu).toHaveCSS("outline-style", "solid");
  await expect(indicator).toBeVisible();
});

test("a vertical line list draws its bar on the leading side", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const dir of ["ltr", "rtl"] as const) {
    await page.goto("/docs/v0/components/tabs");
    const list = page.getByRole("tablist", { name: "Café" });
    await expect(list.locator('[data-slot="tabs-indicator"]')).toBeVisible();
    await list.evaluate((el, direction) => {
      // The built CSS matches right-to-left by language as well as by direction.
      document.documentElement.dir = direction;
      document.documentElement.lang = direction === "rtl" ? "ar" : "en";
      for (const part of [el, ...el.querySelectorAll("[data-orientation]")])
        part.setAttribute("data-orientation", "vertical");
    }, dir);
    await expect
      .poll(() => lineBar(list))
      .toMatchObject({
        fills: [false, true],
        edges: { left: dir === "ltr", right: dir === "rtl", top: true, bottom: true },
      });
    expect((await lineBar(list)).size[0]).toBe(4);
    const leading = dir === "ltr" ? "left" : "right";
    await expect(list).toHaveCSS(`border-${leading}-width`, "1px");
  }
});

test("a field's lower edge has 3:1 contrast against its tile and the page", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const field = page.locator(".studio-preview").getByRole("textbox");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
    const edge = await token(page, "input");
    await expect(field).toHaveCSS("box-shadow", `${edge} 0px -2px 0px 0px inset`);
    const [line, tile, ground] = await paint(page, [
      edge,
      await token(page, "muted"),
      await token(page, "background"),
    ]);
    expect(contrast(line, tile)).toBeGreaterThanOrEqual(3);
    expect(contrast(line, ground)).toBeGreaterThanOrEqual(3);
  }
});

test("enlarged text reflows the workspace and keeps tab navigation aligned", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  await page.addStyleTag({ content: "html {font-size: 200% !important}" });
  const tabs = page.getByRole("tablist", { name: "Workspace settings" });
  for (const width of [320, 390, 768, 920, 1290]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(tabs).toHaveAttribute(
      "data-orientation",
      width <= 390 ? "vertical" : "horizontal",
    );
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const overflow = await page
      .locator(".shades button, .segments button, .bar, .studio-preview form")
      .evaluateAll((els) =>
        els.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent),
      );
    expect(overflow).toEqual([]);
    if (width === 390) {
      await tabs.getByRole("tab", { name: "Workspace" }).press("ArrowDown");
      await expect(tabs.getByRole("tab", { name: "Sharing" })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("switch", { name: "Allow public links" })).toBeVisible();
    }
  }
});

test("panels slide and fade on both pointer and keyboard input", async ({ page }) => {
  for (const [slug, name, slot, property] of [
    ["accordion", "Can I bring my dog?", "accordion-content", "grid-template-rows, opacity"],
    ["collapsible", "3 items", "collapsible-content", "grid-template-rows, opacity"],
    ["progress", "Advance", "progress-indicator", "translate"],
  ] as const) {
    await page.goto(`/docs/v0/components/${slug}`);
    // The page's preview: later examples add more panels and bars.
    const preview = page.locator(".example").first();
    const trigger = preview.getByRole("button", { name });
    const target = preview.locator(`[data-slot="${slot}"]:visible`).last();
    await trigger.click();
    await expect(target).toHaveCSS("transition-property", property);
    if (slug !== "progress") {
      await expect(trigger.locator("svg")).toHaveCSS("transition-property", "rotate");
      await expect(target.locator(":scope > div")).toHaveCSS("transition-property", "transform");
    }
    await page.keyboard.press("Tab");
    await trigger.focus();
    await expect(target).toHaveCSS("transition-property", property);
    await expect(target).not.toHaveCSS("transition-duration", "0s");
    await trigger.press("Enter");
    if (slug === "progress") {
      await expect(target).toHaveCSS("translate", "0%");
    } else {
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
    }
  }
});

test("anchored popups grow out of their trigger on open and close", async ({ page }) => {
  for (const [slug, role, name, slot, key] of [
    ["combobox", "combobox", "Menu item", "combobox-content", "ArrowDown"],
    ["select", "combobox", "Station", "select-content", "ArrowDown"],
    ["dropdown-menu", "button", "Schedule view", "dropdown-menu-content", "Enter"],
    ["popover", "button", "Allergens", "popover-content", "Enter"],
  ] as const) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(`/docs/v0/components/${slug}`);
    const trigger = page.locator("article").getByRole(role, { name }).first();
    const popup = page.locator(`[data-slot="${slot}"]`);
    // Pointer and keyboard open with the same motion.
    for (const open of [() => trigger.click(), () => trigger.press(key)]) {
      await open();
      await expect(popup).toBeVisible();
      await expect(popup).toHaveCSS("transition-property", "opacity, translate, scale");
      await expect(popup).toHaveCSS("transition-duration", "0.18s, 0.18s");
      await expect(popup).toHaveCSS("scale", "none");
      await expect(popup).toHaveCSS("opacity", "1");
      await page.keyboard.press("Escape");
      await expect(popup).toBeHidden();
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await trigger.click();
    await expect(popup).toBeVisible();
    await expect(popup).toHaveCSS("transition-duration", "0s");
    await expect(popup).toHaveCSS("scale", "none");
    await page.keyboard.press("Escape");
  }
});

test("the spinner's solid block goes round its places, and holds still with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/spinner");
  const spinner = page.locator('[data-slot="spinner"]').first();
  const block = spinner.locator(".rush-spinner-block");
  await expect(spinner).toHaveCSS("animation-name", "none");
  await expect(block).toHaveCSS("animation-name", "rush-spinner");
  const stops = await block.evaluate((el) => {
    const [animation] = el.getAnimations();
    animation.pause();
    const round = Number(animation.effect?.getComputedTiming().duration);
    return [0.05, 0.3, 0.55, 0.8].map((at) => {
      animation.currentTime = round * at;
      return getComputedStyle(el).translate;
    });
  });
  expect(stops).toEqual(["0px", "9px", "9px 9px", "0px 9px"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(block).toHaveCSS("animation-name", "none");
  await expect(block).toHaveCSS("translate", "none");
});

test("a tooltip has no arrow and clears its trigger's focus outline", async ({ page }) => {
  await page.goto("/docs/v0/components/tooltip");
  const trigger = page.getByRole("button", { name: "Save recipe" });
  await trigger.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  const tooltip = page.getByRole("tooltip");
  await expect(tooltip).toBeVisible();
  await expect(tooltip.locator("*")).toHaveCount(0);
  await expectRounded(tooltip, "4px");
  await expect(trigger).toHaveCSS("outline-width", "3px");
  await expect
    .poll(async () => {
      const [tip, button] = await Promise.all([tooltip.boundingBox(), trigger.boundingBox()]);
      return Math.round((button?.y ?? 0) - (tip?.y ?? 0) - (tip?.height ?? 0));
    })
    .toBe(6);
});

test("floating panels have no outline, and an edge in forced colours", async ({ page }) => {
  for (const [slug, name, slot] of [
    ["dialog", "View order", "dialog-content"],
    ["alert-dialog", "Archive menu", "alert-dialog-content"],
    ["popover", "Allergens", "popover-content"],
    ["sheet", "Menu filters", "sheet-content"],
  ] as const) {
    await page.emulateMedia({ forcedColors: "none" });
    await page.goto(`/docs/v0/components/${slug}`);
    await page.getByRole("button", { name }).click();
    const panel = page.locator(`[data-slot="${slot}"]`);
    await expect(panel).toBeVisible();
    for (const side of ["top", "right", "bottom", "left"])
      await expect(panel).toHaveCSS(`border-${side}-width`, "0px");
    // The only shadow is the cast one, with no ring around the panel.
    expect(
      await panel.evaluate((el) => getComputedStyle(el).boxShadow.match(/0px 0px 0px 1px/)),
    ).toBeNull();
    expect(await outerShadow(panel)).toBe(true);
    await page.emulateMedia({ forcedColors: "active" });
    for (const side of ["top", "right", "bottom", "left"])
      await expect(panel).toHaveCSS(`border-${side}-width`, "1px");
  }
});

// Records every fill glide the page starts, by item label.
async function recordGlides(page: import("@playwright/test").Page) {
  await page.addInitScript(() => {
    const log: string[] = [];
    Object.assign(window, { glides: log });
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      if (this.matches('[data-slot="radio-group-indicator"]')) {
        log.push(`radio ${this.closest("label")?.textContent?.trim() ?? ""}`);
      } else if (this.matches(".rush-tile-mark")) {
        const item = this.closest(".rush-option") ?? this.parentElement;
        log.push(item?.textContent?.trim() ?? "");
      }
      return animate.call(this, keyframes, options);
    };
  });
}
const glides = (page: import("@playwright/test").Page) =>
  page.evaluate(() => (window as unknown as { glides: string[] }).glides);

test("the fill travels to the newly current page", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/pagination");
  const pages = page.getByRole("navigation", { name: "Daily shifts" });
  await pages.getByRole("link", { name: "Page 2" }).click();
  await expect.poll(() => glides(page)).toContain("2");
  await pages.getByRole("link", { name: "Page 3" }).press("Enter");
  await expect.poll(() => glides(page)).toContain("3");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await pages.getByRole("link", { name: "Page 1" }).click();
  await expect(pages.getByRole("link", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  expect(await glides(page)).not.toContain("1");
});

test("the docs navigation's fill travels to the next page, section and view", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/button");
  await page.locator(".component-nav").getByRole("link", { name: "Checkbox" }).click();
  await expect(page).toHaveURL(/checkbox$/);
  await expect.poll(() => glides(page)).toContain("Checkbox");
  // The keyboard plays the same slide, and the view switch slides too.
  await page.locator(".bar nav").getByRole("link", { name: "Theming" }).press("Enter");
  await expect(page).toHaveURL(/theming$/);
  await expect.poll(() => glides(page)).toContain("Theming");
  await page.locator(".studio .toolbar").getByRole("button", { name: "Code", exact: true }).click();
  await expect.poll(() => glides(page)).toContain("Code");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".studio .toolbar").getByRole("button", { name: "Preview" }).click();
  expect(await glides(page)).not.toContain("Preview");
});

// Holds every glide partway, so the next choice always interrupts it. Each entry
// has the fill's centre within its group as the glide starts and where it is held.
type Held = { item: string; start: number[]; drawn: number[] };
async function holdGlides(page: import("@playwright/test").Page) {
  await page.addInitScript(() => {
    const log: Held[] = [];
    Object.assign(window, { held: log });
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      const animation = animate.call(this, keyframes, options);
      const group = this.closest("[data-rush-glide]");
      if (!group) return animation;
      const centre = (time: number) => {
        animation.currentTime = time;
        const fill = this.getBoundingClientRect();
        const box = group.getBoundingClientRect();
        return [fill.x + fill.width / 2 - box.x, fill.y + fill.height / 2 - box.y];
      };
      animation.pause();
      const item = this.closest("label, a, button, [role]")?.textContent?.trim() ?? "";
      log.push({ item, start: centre(0), drawn: centre(60) });
      return animation;
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  return () => page.evaluate(() => (window as unknown as { held: Held[] }).held);
}
const apart = ([x, y]: number[], [left, top]: number[]) => Math.hypot(x - left, y - top);
/** The second glide starts where the first was held, and both really move. */
function continues([first, second]: Held[]) {
  expect(apart(first.start, first.drawn)).toBeGreaterThan(2);
  expect(apart(second.start, first.drawn)).toBeLessThan(1);
  expect(apart(second.start, second.drawn)).toBeGreaterThan(2);
}

for (const { name, path, group, role, choices } of [
  {
    name: "toggle group",
    path: "components/toggle-group",
    group: ["group", "Sort menu"],
    role: "button",
    choices: ["Newest", "Cheapest", "Newest"],
  },
  {
    name: "radio group",
    path: "components/radio-group",
    group: ["radiogroup", "Delivery schedule"],
    role: "radio",
    choices: ["Monthly", "Weekly", "Monthly"],
  },
  {
    name: "pagination",
    path: "components/pagination",
    group: ["navigation", "Daily shifts"],
    role: "link",
    choices: ["Page 2", "Page 3", "Page 2"],
  },
] as const) {
  test(`a fill interrupted mid-slide continues from where it is: ${name}`, async ({ page }) => {
    const held = await holdGlides(page);
    await page.goto(`/docs/v0/${path}`);
    const choose = (choice: string) =>
      page.getByRole(group[0], { name: group[1] }).getByRole(role, { name: choice }).click();
    await choose(choices[0]);
    await expect.poll(async () => (await held()).length).toBe(1);
    await choose(choices[1]);
    await expect.poll(async () => (await held()).length).toBe(2);
    continues(await held());
    await page.emulateMedia({ reducedMotion: "reduce" });
    await choose(choices[2]);
    await page.waitForTimeout(100);
    expect(await held()).toHaveLength(2);
  });
}

test("a fill interrupted mid-slide continues from where it is: menu segments", async ({ page }) => {
  const held = await holdGlides(page);
  await page.goto("/docs/v0/components/dropdown-menu");
  await page.locator("article").getByRole("button", { name: "Order view" }).click();
  const popup = page.getByRole("menu");
  await expect
    .poll(() => popup.evaluate((el) => el.getAnimations({ subtree: true }).length))
    .toBe(0);
  const twelve = popup.getByRole("menuitemradio", { name: "12-hour" });
  const twentyFour = popup.getByRole("menuitemradio", { name: "24-hour" });
  await twelve.click();
  await expect.poll(async () => (await held()).length).toBe(1);
  await twentyFour.click();
  await expect.poll(async () => (await held()).length).toBe(2);
  continues(await held());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await twelve.click();
  await expect(twelve).toHaveAttribute("aria-checked", "true");
  await page.waitForTimeout(100);
  expect(await held()).toHaveLength(2);
});

// Each docs page renders its own navigation, so these groups are replaced.
for (const { name, nav, links } of [
  { name: "header", nav: ".bar nav", links: ["Components", "Theming", "Foundations"] },
  { name: "sidebar", nav: ".component-nav", links: ["Button", "Checkbox", "Combobox"] },
]) {
  test(`a replaced group hands its fill to the next one: ${name}`, async ({ page }) => {
    const held = await holdGlides(page);
    await page.goto("/docs/v0/components/button");
    const link = (index: number) =>
      page.locator(nav).getByRole("link", { name: links[index], exact: true });
    const mark = await link(0).evaluate((el) => {
      // Tells a replaced group from one that was kept.
      (el.closest("nav") as HTMLElement).dataset.first = "";
      const fill = (el.querySelector(".rush-tile-mark") as Element).getBoundingClientRect();
      const box = (el.closest("nav") as Element).getBoundingClientRect();
      return [fill.x + fill.width / 2 - box.x, fill.y + fill.height / 2 - box.y];
    });
    await link(1).click();
    await expect.poll(async () => (await held()).length).toBe(1);
    await expect(page.locator(`${nav}[data-first]`)).toHaveCount(0);
    expect(apart((await held())[0].start, mark)).toBeLessThan(1);
    await link(2).click();
    await expect.poll(async () => (await held()).length).toBe(2);
    continues(await held());
    await page.emulateMedia({ reducedMotion: "reduce" });
    await link(1).click();
    await expect(link(1)).toHaveAttribute("aria-current", "page");
    await page.waitForTimeout(100);
    expect(await held()).toHaveLength(2);
  });
}

test("a fill that follows the scroll continues from where it is", async ({ page }) => {
  const held = await holdGlides(page);
  await page.setViewportSize({ width: 1280, height: 700 });
  await page.goto("/docs/v0/theming");
  await expect(page.locator('.toc a[aria-current="location"]')).toHaveCount(1);
  await page.mouse.move(400, 400);
  for (let count = 1; count <= 2; count++) {
    await expect
      .poll(
        async () => {
          await page.mouse.wheel(0, 200);
          return (await held()).length;
        },
        { intervals: [50] },
      )
      .toBeGreaterThanOrEqual(count);
  }
  continues(await held());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(300);
  const before = (await held()).length;
  const current = page.locator('.toc a[aria-current="location"]');
  const section = await current.textContent();
  await expect
    .poll(
      async () => {
        await page.mouse.wheel(0, -400);
        return current.textContent();
      },
      { intervals: [50] },
    )
    .not.toBe(section);
  await page.waitForTimeout(100);
  expect(await held()).toHaveLength(before);
});

test("a darker block crosses a skeleton, mirrored in right-to-left and hidden when still", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/skeleton");
  const skeleton = page.locator('[data-slot="skeleton"]').first();
  const block = () =>
    skeleton.evaluate((el) => {
      const style = getComputedStyle(el, "::after");
      const { height, backgroundColor, backgroundImage, animationName, translate } = style;
      return { height, backgroundColor, backgroundImage, animationName, translate };
    });
  const height = await skeleton.evaluate((el) => getComputedStyle(el).height);
  await expect(skeleton).toHaveCSS("animation-name", "none");
  expect(await block()).toMatchObject({
    height,
    backgroundImage: "none",
    animationName: "rush-skeleton",
  });
  const [tile, darker, ground] = await paint(page, [
    await background(skeleton),
    (await block()).backgroundColor,
    await token(page, "background"),
  ]);
  expect(contrast(tile, ground)).toBeGreaterThan(1.1);
  expect(contrast(darker, ground)).toBeGreaterThan(contrast(tile, ground));
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await block()).toMatchObject({ animationName: "none", translate: "-100%" });
  await page.evaluate(() => {
    document.documentElement.dir = "rtl";
    document.documentElement.lang = "ar";
  });
  expect((await block()).translate).toBe("100%");
});

test("the radio fill travels to the newly checked radio", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/radio-group");
  const group = page.getByRole("radiogroup", { name: "Delivery schedule" });
  await group.getByRole("radio", { name: "Monthly" }).click();
  await expect.poll(() => glides(page)).toContain("radio Monthly");
  // Arrow keys check the next radio, and the fill follows the same way.
  await page.keyboard.press("ArrowUp");
  await expect(group.getByRole("radio", { name: "Weekly" })).toBeChecked();
  await expect.poll(() => glides(page)).toContain("radio Weekly");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await group.getByRole("radio", { name: "Daily" }).click();
  await expect(group.getByRole("radio", { name: "Daily" })).toBeChecked();
  expect(await glides(page)).not.toContain("radio Daily");
});

test("the section being read sits on a grey tile that follows the scroll", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1280, height: 700 });
  await page.goto("/docs/v0/theming");
  const toc = page.getByRole("complementary", { name: "On this page" });
  const current = toc.locator('a[aria-current="location"]');
  await expect(current).toHaveCount(1);
  const first = await current.textContent();
  const mark = current.locator(".rush-tile-mark");
  await expect(mark).toHaveCSS("background-color", await token(page, "muted"));
  await expect(mark).toHaveCSS("box-shadow", `${await token(page, "ink")} 4px 0px 0px 0px inset`);
  await page.mouse.move(400, 400);
  for (let step = 0; step < 6; step++) await page.mouse.wheel(0, 500);
  await expect.poll(() => current.textContent()).not.toBe(first);
  await expect.poll(async () => (await glides(page)).length).toBeGreaterThan(0);
  // Following a link marks its section as well.
  const last = toc.getByRole("link").last();
  await last.click();
  await expect(last).toHaveAttribute("aria-current", "location");
});

test("a selected table row takes a stronger tint and an ink edge", async ({ page }) => {
  await page.goto("/docs/v0/components/table");
  const cell = (name: string) =>
    page
      .getByRole("row", { name: new RegExp(name) })
      .locator("td")
      .first();
  const edge = (name: string) =>
    cell(name).evaluate((el) => {
      const style = getComputedStyle(el, "::after");
      return { scale: style.scale, edge: style.boxShadow };
    });
  const ink = `${await token(page, "ink")} 4px 0px 0px 0px inset`;
  await expect.poll(() => edge("Jonas")).toEqual({ scale: "1", edge: ink });
  await expect(cell("Jonas")).toHaveCSS("background-color", await token(page, "muted"));
  await expect.poll(() => edge("Maja")).toEqual({ scale: "1 0", edge: ink });
  await expect(cell("Maja")).not.toHaveCSS("background-color", await token(page, "muted"));
  await page.getByRole("checkbox", { name: "Copy Maja" }).click();
  await expect.poll(() => edge("Maja")).toEqual({ scale: "1", edge: ink });
  await page.mouse.move(0, 0);
  await expect(cell("Maja")).toHaveCSS("background-color", await token(page, "muted"));
});

test("progress fills with the lead, ends in ink and leaves a gap", async ({ page }) => {
  await page.goto("/docs/v0/components/progress");
  const bar = page.getByRole("progressbar", { name: "Menu upload" });
  const track = bar.locator('[data-slot="progress-track"]');
  const fill = bar.locator('[data-slot="progress-indicator"]');
  await expect(track).toHaveCSS("height", "10px");
  await expect(fill).toHaveCSS("background-color", await token(page, "lead"));
  const end = await fill.evaluate((el) => {
    const style = getComputedStyle(el, "::after");
    const box = el.getBoundingClientRect();
    const all = (el.parentElement as HTMLElement).getBoundingClientRect();
    return {
      colour: style.backgroundColor,
      width: style.width,
      at: Math.round(((box.right - all.left) / all.width) * 100),
    };
  });
  expect(end).toEqual({ colour: await token(page, "ink"), width: "4px", at: 60 });
  const rest = () => track.evaluate((el) => getComputedStyle(el, "::after").translate);
  expect(await rest()).toMatch(/60%.*3px/);
  // With nothing done yet, what is left takes the whole track.
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await expect.poll(rest).not.toMatch(/[1-9]\d*%/);
});

test("menu choices fill their square and show a check or a dot", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const fill = (item: import("@playwright/test").Locator) =>
    item.locator('[data-slot="tile-mark"]').evaluate((el) => getComputedStyle(el).scale);
  const drawn = (item: import("@playwright/test").Locator) =>
    item.locator(".rush-check-path").evaluate((el) => getComputedStyle(el).strokeDashoffset);
  await page.goto("/docs/v0/components/dropdown-menu");
  await page.getByRole("button", { name: "Schedule view" }).click();
  const breaks = page.getByRole("menuitemcheckbox", { name: "Breaks" });
  const open = page.getByRole("menuitemcheckbox", { name: "Open shifts" });
  await expect(breaks).toHaveAttribute("aria-checked", "true");
  await expect.poll(() => fill(breaks)).toBe("1");
  await expect.poll(() => drawn(breaks)).toBe("0px");
  await expect.poll(() => fill(open)).toBe("0");
  await expect.poll(() => drawn(open)).toBe("1px");
  await open.press("Space");
  await expect(open).toHaveAttribute("aria-checked", "true");
  await expect.poll(() => fill(open)).toBe("1");
  await expect.poll(() => drawn(open)).toBe("0px");

  // A single choice shows a dot, and its fill moves to the new item.
  const station = page.getByRole("menuitemradio", { name: "Station" });
  const person = page.getByRole("menuitemradio", { name: "Person" });
  await expect(station.locator(".rush-radio-dot")).toBeVisible();
  await expect(station.locator("svg")).toHaveCount(0);
  await expect.poll(() => fill(station)).toBe("1");
  await person.click();
  await expect(person).toHaveAttribute("aria-checked", "true");
  await expect.poll(() => fill(person)).toBe("1");
  await expect.poll(() => fill(station)).toBe("0");
  await expect.poll(() => glides(page)).toContain("Person");
});

test("menus keep their items in line and fit their longest one", async ({ page }) => {
  await page.goto("/docs/v0/components/dropdown-menu");
  await page.getByRole("button", { name: "Booking actions" }).click();
  const items = page.getByRole("menuitem");
  await expect(items).toHaveCount(4);
  for (const item of await items.all()) {
    await expect.poll(async () => (await item.boundingBox())?.height).toBe(40);
  }
  // An item without an icon lines its text up with the ones that have one.
  const start = (name: string) =>
    page.getByRole("menuitem", { name }).evaluate((item) => {
      const body = item.querySelector(".rush-option-body");
      const text = [...(body?.childNodes ?? [])].find((node) => node.nodeType === Node.TEXT_NODE);
      const range = document.createRange();
      range.selectNodeContents(text as Node);
      return range.getBoundingClientRect().left;
    });
  expect(Math.abs((await start("Show receipt")) - (await start("Add a guest")))).toBeLessThan(1);
  await page.keyboard.press("Escape");

  // A submenu opens beside its item, whose lead stays filled while it is open.
  await page.getByRole("button", { name: "Receipt" }).click();
  const send = page.getByRole("menuitem", { name: "Send to" });
  await send.press("ArrowRight");
  await expect(page.getByRole("menuitem", { name: "Email" })).toBeFocused();
  await expect(send.locator(".rush-option-lead")).toHaveCSS(
    "background-color",
    await token(page, "lead"),
  );
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");

  // A compact menu has shorter items, and checkbox items leave it open.
  await page.getByRole("button", { name: "Columns" }).click();
  const station = page.getByRole("menuitemcheckbox", { name: "Station" });
  await expect.poll(async () => (await station.boundingBox())?.height).toBe(32);
  await station.click();
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(
    page.getByRole("columnheader", { name: "Station", includeHidden: true }),
  ).toHaveCount(1);
});

test("menu items keep a 44px target on touch screens", async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto("/docs/v0/components/dropdown-menu");
  await page.getByRole("button", { name: "Order view" }).tap();
  const items = page.getByRole("menuitemradio");
  await expect(items).toHaveCount(4);
  for (const item of await items.all()) {
    await expect.poll(async () => (await item.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  await context.close();
});

test("in forced colours a checked radio's dot stands out from its fill", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/docs/v0/components/radio-group");
  const weekly = page.getByRole("radio", { name: "Weekly" });
  await expect(weekly).toBeChecked();
  const [fill, dot] = await paint(page, [
    await background(weekly.locator('[data-slot="radio-group-indicator"]')),
    await background(weekly.locator(".rush-radio-dot")),
  ]);
  expect(contrast(fill, dot)).toBeGreaterThanOrEqual(3);
});

for (const key of ["Tab", "Shift+Tab"]) {
  test(`${key} leaves an open combobox without landing on anything hidden`, async ({ page }) => {
    await page.goto("/docs/v0/components/combobox");
    const input = page.locator(".stage").first().getByRole("combobox", { name: "Menu item" });
    await input.press("ArrowDown");
    const list = page.locator('[data-slot="combobox-content"]');
    await expect(list).toBeVisible();
    // Base UI hides the rest of the page from screen readers while the list is open.
    await expect(page.locator("header")).toHaveAttribute("aria-hidden", "true");
    // Marks anything that takes focus while it is still hidden.
    await page.evaluate(() =>
      document.addEventListener("focusin", ({ target }) => {
        if (target instanceof Element && target.closest('[aria-hidden="true"]'))
          target.setAttribute("data-landed-hidden", "");
      }),
    );
    await page.keyboard.press(key);
    await expect(input).not.toBeFocused();
    await expect(list).toBeHidden();
    await expect(page.locator("header")).not.toHaveAttribute("aria-hidden");
    await expect(page.locator("[data-landed-hidden]")).toHaveCount(0);
  });
}

test("toasts stack from the edge, and F6 reaches them and comes back", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/docs/v0/components/toast");
  const stage = page.locator(".stage");
  const toasts = page.getByRole("region", { name: "Notifications" });
  await stage.getByRole("button", { name: "Info" }).press("Enter");
  await stage.getByRole("button", { name: "Mark as served" }).press("Enter");
  const older = toasts.getByRole("dialog", { name: "The kitchen closes at 20:00" });
  const newer = toasts.getByRole("dialog", { name: "Table 4 served" });
  const boxes = async () => [await older.boundingBox(), await newer.boundingBox()];
  await expect
    .poll(async () => {
      const [a, b] = await boxes();
      return a && b ? b.y - (a.y + a.height) : null;
    })
    .toBe(8);
  const [, low] = await boxes();
  const view = page.viewportSize();
  expect((low?.y ?? 0) + (low?.height ?? 0)).toBe((view?.height ?? 0) - 16);

  await page.keyboard.press("F6");
  await expect(toasts).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(newer).toBeFocused();
  await expect(newer).toHaveCSS("outline-width", "3px");
  await page.keyboard.press("Tab");
  await expect(newer.getByRole("button", { name: "Undo" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(newer).toHaveCount(0);
  await expect(older).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(older).toHaveCount(0);
  await expect(stage.getByRole("button", { name: "Mark as served" })).toBeFocused();
});

test("a toast undoes an action and stays above an open dialog", async ({ page }) => {
  await page.goto("/docs/v0/components/toast");
  const stage = page.locator(".stage");
  await stage.getByRole("button", { name: "Mark as served" }).click();
  await expect(stage.getByText("Next: an oat latte for table 2.")).toBeVisible();
  const toasts = page.getByRole("region", { name: "Notifications" });
  await toasts.getByRole("button", { name: "Undo" }).click();
  await expect(stage.getByText(/Next: two flat whites/)).toBeVisible();
  await expect(toasts.getByRole("dialog")).toHaveCount(0);

  await stage.getByRole("button", { name: "Mark as served" }).click();
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator(".component-nav").getByRole("link", { name: "Dialog", exact: true }).click();
  await page.getByRole("button", { name: "View order" }).click();
  const dialog = page.locator('[data-slot="dialog-content"]');
  await expect(dialog).toBeVisible();
  await toasts.getByRole("button", { name: "Close" }).click();
  await expect(toasts.getByRole("dialog")).toHaveCount(0);
  await expect(dialog).toBeVisible();
});

test("a toast follows a task, and matches the density", async ({ page }) => {
  await page.goto("/docs/v0/components/toast");
  await page.getByRole("button", { name: "Send shifts" }).click();
  const toast = page.locator('[data-slot="toast"]');
  await expect(toast).toHaveAttribute("data-type", "loading");
  await expect(toast).toHaveCSS("height", "44px");
  await page.evaluate(() => {
    document.documentElement.dataset.rushDensity = "compact";
  });
  await expect(toast).toHaveCSS("height", "36px");
  await expect(toast).toHaveAttribute("data-type", "success");
  await expect(toast).toContainText("Shifts sent");
});
