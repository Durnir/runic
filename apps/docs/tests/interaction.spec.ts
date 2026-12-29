import { expect, type Locator, test } from "@playwright/test";

// Runic marks states with a single stroke on flat surfaces. Only overlays and the slider grip
// cast a shadow, so any visible layer that is not inset counts as an outer one.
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

// The short light bar under a toggle, pagination link, segment or tab plate.
const bar = (locator: Locator) =>
  locator.evaluate((el) => {
    const style = getComputedStyle(el, "::after");
    return {
      content: style.content,
      scale: style.scale,
      background: style.backgroundColor,
      transitionDuration: style.transitionDuration,
    };
  });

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

const lichen = "rgb(73, 103, 42)";
const fjord = "rgb(36, 95, 134)";

test("keyboard focus draws a slate inner ring, and on states show only their fill or stroke", async ({
  page,
}) => {
  await page.goto("/docs/v0/theming");
  await page.getByRole("button", { name: "Light", exact: true }).click();
  await page.getByRole("button", { name: "Lichen", exact: true }).click();
  const preview = page.locator(".studio-preview");
  const controls = [
    [preview.getByRole("tab", { name: "Workspace", exact: true }), false],
    [preview.getByRole("textbox"), false],
    [preview.getByRole("switch"), true],
    [preview.getByRole("slider", { name: "Local storage limit" }), false],
    [preview.getByRole("checkbox"), true],
    [preview.getByRole("button", { name: "Save changes" }), false],
  ] as const;
  await expect(preview.getByRole("switch")).toBeChecked();
  await expect(preview.getByRole("checkbox")).toBeChecked();
  // The selected tab sits on a flat plate whose stroke carries the accent.
  await expect
    .poll(() => bar(preview.locator('[data-slot="tabs-indicator"]')))
    .toMatchObject({ content: '""', background: lichen });
  await page.keyboard.press("Tab");
  for (const [control, filled] of controls) {
    await control.focus();
    const surface = control.locator(
      'xpath=ancestor-or-self::*[contains(@class,"runic-control")][1]',
    );
    await expect(surface).toHaveCSS("outline-style", "none");
    const className = (await surface.getAttribute("class")) ?? "";
    const field = className.includes("runic-input");
    await expect(surface).toHaveCSS(
      "box-shadow",
      field ? /0px -1px 0px 0px inset/ : /0px 0px 0px 2px inset/,
    );
    // The slider grip is the one control that keeps a small cast shadow.
    expect(await outerShadow(surface)).toBe(className.includes("runic-grip"));
    if (filled) await expect(surface).toHaveCSS("background-color", lichen);
    else await expect(surface).not.toHaveCSS("background-color", lichen);
    const [accent, key] = await surface.evaluate((el) =>
      ["--runic-light", "--runic-key"].map((name) =>
        getComputedStyle(el).getPropertyValue(name).trim(),
      ),
    );
    expect(accent).toBe("#49672a");
    // Fields light their border in the accent. Every other control keeps focus off the accent.
    if (field) expect(key).toBe(accent);
    else expect(key).not.toBe(accent);
  }
  await page.emulateMedia({ forcedColors: "active" });
  for (const [control] of controls) {
    await control.focus();
    await expect(
      control.locator('xpath=ancestor-or-self::*[contains(@class,"runic-control")][1]'),
    ).toHaveCSS("outline-style", "solid");
  }
});

test("pointer and keyboard activation share the same brief motion", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const preview = page.locator(".studio-preview");
  const button = preview.getByRole("button", { name: "Save changes" });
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
  const toggle = preview.getByRole("switch");
  const thumb = toggle.locator('[data-slot="switch-thumb"]');
  await toggle.click();
  await expect(thumb).toHaveCSS("transition-duration", "0.22s");
  await toggle.press("Space");
  await expect(toggle).toBeChecked();
  await expect(thumb).toHaveCSS("transition-duration", "0.22s");
  // The check is etched along its path: drawn on, then erased faster.
  const checkbox = preview.getByRole("checkbox", { name: "Download on Wi-Fi only" });
  const stroke = checkbox.locator(".runic-stroke");
  await expect(stroke).toHaveCSS("transition-property", "stroke-dashoffset");
  await checkbox.press("Space");
  await expect(checkbox).not.toBeChecked();
  await expect(stroke).toHaveCSS("transition-duration", "0.09s");
  await expect(stroke).toHaveCSS("stroke-dashoffset", "1px");
  await checkbox.click();
  await expect(checkbox).toBeChecked();
  await expect(stroke).toHaveCSS("transition-duration", "0.18s");
  await expect(stroke).toHaveCSS("stroke-dashoffset", "0px");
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
  await expect(stroke).toHaveCSS("transition-duration", "0s");
});

test("the light bar draws out and retracts on both pointer and keyboard input", async ({
  page,
}) => {
  await page.goto("/docs/v0/components/toggle");
  const toggle = page.getByRole("button", { name: "Save route" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect.poll(() => bar(toggle)).toMatchObject({ content: '""', scale: "0 1" });
  for (const press of [() => toggle.click(), () => toggle.press("Space")]) {
    await press();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() => bar(toggle)).toMatchObject({ scale: "1", transitionDuration: "0.16s" });
    await press();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect
      .poll(() => bar(toggle))
      .toMatchObject({ scale: "0 1", transitionDuration: "0.1s" });
  }
  expect(await toggle.evaluate((el) => getComputedStyle(el, "::after").transitionProperty)).toBe(
    "scale",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await toggle.press("Space");
  await expect.poll(() => bar(toggle)).toMatchObject({ scale: "1", transitionDuration: "0s" });
});

test("switching a control off clears its state mark without moving focus", async ({ page }) => {
  for (const [slug, role, name] of [
    ["toggle", "button", "Save route"],
    ["toggle-group", "button", "Bus"],
    ["switch", "switch", "Automatic backups"],
    ["checkbox", "checkbox", "Push notifications"],
  ] as const) {
    await page.goto(`/docs/v0/components/${slug}`);
    const toggle = page.getByRole(role, { name });
    const bars = role === "button";
    const state = bars ? "aria-pressed" : "aria-checked";
    // Toggles show a light bar. Switches and checkboxes fill with the accent.
    const marked = async (on: boolean) => {
      if (bars) {
        await expect.poll(() => bar(toggle)).toMatchObject({ scale: on ? "1" : "0 1" });
      } else if (on) {
        await expect(toggle).toHaveCSS("background-color", fjord);
      } else {
        await expect(toggle).not.toHaveCSS("background-color", fjord);
      }
      expect(await outerShadow(toggle)).toBe(false);
    };
    if (!bars) await toggle.uncheck();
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
    await expect(toggle).toHaveCSS("box-shadow", /0px 0px 0px 2px inset/);
    await marked(false);
    if (bars) expect((await bar(toggle)).transitionDuration).toBe("0s");
    await page.emulateMedia({ forcedColors: "active" });
    await expect(toggle).toHaveCSS("outline-style", "solid");
    await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "none" });
  }
});

test("a round radio keeps its keyboard cue and grows its dot once selected", async ({ page }) => {
  await page.goto("/docs/v0/components/radio-group");
  const daily = page.getByRole("radio", { name: "Daily" });
  const mark = daily.locator('[data-slot="radio-group-indicator"]');
  await page.keyboard.press("Tab");
  await daily.focus();
  await expect(daily).not.toBeChecked();
  await expect(daily).toHaveCSS("rotate", "none");
  await expect(daily).toHaveCSS("box-shadow", /0px 0px 0px 2px inset/);
  expect(await outerShadow(daily)).toBe(false);
  await expect(mark).toHaveCSS("scale", "0");
  await expect(mark).toHaveCSS("transition-property", "scale");
  await daily.press("Space");
  await expect(daily).toBeChecked();
  await expect(mark).toHaveCSS("scale", "1");
  await expect(mark).toHaveCSS("background-color", fjord);
  await expect(daily).toHaveCSS("border-color", fjord);
  expect(await outerShadow(daily)).toBe(false);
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

test("textarea uses a single accent edge, rounded corners and a solid high-contrast fallback", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/docs/v0/theming");
  await page.getByRole("button", { name: "Latte", exact: true }).click();
  await page.goto("/docs/v0/components/textarea");
  const notes = page.getByRole("textbox", { name: "Travel notes" });
  await notes.click();
  await expect(notes).toHaveCSS("outline-style", "none");
  await expect(notes).toHaveCSS("border-color", "rgb(208, 164, 127)");
  await expectRounded(notes, "2px");
  expect(await outerShadow(notes)).toBe(false);
  await notes.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(notes).toBeFocused();
  await expect(notes).toHaveCSS("outline-style", "none");
  await page.emulateMedia({ forcedColors: "active" });
  await expect(notes).toHaveCSS("outline-style", "solid");
});

test("fields share one focus edge, with a solid high-contrast alternative", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/docs/v0/theming");
  await page.getByRole("button", { name: "Latte", exact: true }).click();
  for (const [slug, slot] of [
    ["input", "input"],
    ["combobox", "combobox-input"],
    ["select", "select-trigger"],
  ]) {
    await page.goto(`/docs/v0/components/${slug}`);
    const field = page.locator(`article [data-slot="${slot}"]`).first();
    await page.keyboard.press("Tab");
    await field.focus();
    await expectRounded(field, "2px");
    await expect(field).toHaveCSS("border-color", "rgb(208, 164, 127)");
    await expect(field).toHaveCSS("outline-style", "none");
    expect(await outerShadow(field)).toBe(false);
    await page.emulateMedia({ forcedColors: "active" });
    await expect(field).toHaveCSS("outline-style", "solid");
    await page.emulateMedia({ forcedColors: "none" });
  }
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  const popup = page.locator('[data-slot="select-content"]');
  await expectRounded(popup, "2.66667px");
  await expect(popup).toHaveCSS("transition-duration", "0.18s, 0.18s");
  const row = popup.locator("[data-highlighted]");
  await expect(row).toHaveCSS("outline-style", "none");
  await expect(row).toHaveCSS("box-shadow", "none");
  await page.emulateMedia({ forcedColors: "active" });
  await expect(row).toHaveCSS("outline-style", "solid");
});

test("hovered options and menu rows use only the neutral background", async ({ page }) => {
  for (const [slug, trigger, label] of [
    ["combobox", "Show options", "Oslo"],
    ["select", "Departure port", "Oslo"],
    ["dropdown-menu", "Map layers", "Ferry routes"],
  ]) {
    await page.goto(`/docs/v0/components/${slug}`);
    await page
      .locator("article")
      .getByRole(slug === "select" ? "combobox" : "button", { name: trigger })
      .click();
    const item = page.locator(".runic-row").filter({ hasText: label });
    await item.hover();
    await expect(item).toHaveAttribute("data-highlighted", "");
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
      await expect(item).toHaveCSS(
        "background-color",
        colorScheme === "light" ? "rgb(221, 225, 217)" : "rgb(47, 53, 61)",
      );
      await expect(item).toHaveCSS("box-shadow", "none");
      await expect(item).toHaveCSS("outline-style", "none");
    }
  }
});

function contrast(first: string, second: string) {
  function luminance(color: string) {
    const [r, g, b] = (color.match(/\d+/g) ?? []).map((n) => {
      const v = Number(n) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
  }
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

test("the off track stays neutral and distinct from Fjord and Ice", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const control = page.getByRole("switch", { name: "Available offline" });
  const colours = () =>
    control.evaluate((el) => [
      getComputedStyle(el).backgroundColor,
      getComputedStyle(el.querySelector('[data-slot="switch-thumb"]') as HTMLElement)
        .backgroundColor,
    ]);
  for (const theme of ["Light", "Dark"]) {
    await page.getByRole("button", { name: theme, exact: true }).click();
    const offTracks = new Set<string>();
    for (const accent of ["Fjord", "Ice"]) {
      await page.getByRole("button", { name: accent, exact: true }).click();
      await control.uncheck();
      const [off, offThumb] = await colours();
      offTracks.add(off);
      await control.check();
      const [on, onThumb] = await colours();
      expect(contrast(on, off)).toBeGreaterThanOrEqual(3);
      expect(contrast(off, offThumb)).toBeGreaterThanOrEqual(3);
      expect(contrast(on, onThumb)).toBeGreaterThanOrEqual(3);
    }
    expect(offTracks.size).toBe(1);
  }
});

test("line tabs use a moving bar with no shadow around the label", async ({ page }) => {
  await page.goto("/docs/v0/components/tabs");
  const outbound = page.getByRole("tab", { name: "Outbound" });
  const back = page.getByRole("tab", { name: "Return" });
  const indicator = page.locator('[data-slot="tabs-indicator"]').first();
  await back.click();
  await expect(back).toHaveCSS("box-shadow", "none");
  await expect(back).toHaveCSS("outline-style", "none");
  expect(await back.evaluate((el) => getComputedStyle(el, "::before").content)).toBe("none");
  await expect(indicator).toBeVisible();
  await expect(indicator).toHaveCSS("box-shadow", "none");
  await back.press("ArrowLeft");
  await expect(outbound).toBeFocused();
  await expect(outbound).toHaveCSS("box-shadow", "none");
  await expect(indicator).toBeHidden();
  expect(await outbound.evaluate((el) => getComputedStyle(el, "::after").height)).toBe("3px");
  await page.keyboard.press("Enter");
  await expect(outbound).toHaveAttribute("aria-selected", "true");
  await page.emulateMedia({ forcedColors: "active" });
  await expect(outbound).toHaveCSS("outline-style", "solid");
});

test("input borders have 3:1 contrast against their surface in both themes", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const field = page.locator("#workspace");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
    await expect(field).toHaveCSS("border-top-width", "1px");
    const [border, surface] = await field.evaluate((el) => {
      const style = getComputedStyle(el);
      return [style.borderTopColor, style.backgroundColor];
    });
    const ratio = contrast(border, surface);
    expect(ratio).toBeGreaterThanOrEqual(3);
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
      .locator(".swatches button, .segments button, .bar, .studio-preview form")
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
    ["accordion", "Can I bring a bicycle?", "accordion-content", "grid-template-rows, opacity"],
    ["collapsible", "3 stops", "collapsible-content", "grid-template-rows, opacity"],
    ["progress", "Advance", "progress-indicator", "transform"],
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
      await expect(target).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
    } else {
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
    }
  }
});

test("anchored popups grow out of their trigger on open and close", async ({ page }) => {
  for (const [slug, role, name, slot, key] of [
    ["combobox", "combobox", "Destination", "combobox-content", "ArrowDown"],
    ["select", "combobox", "Departure port", "select-content", "ArrowDown"],
    ["dropdown-menu", "button", "Map layers", "dropdown-menu-content", "Enter"],
    ["popover", "button", "Fare details", "popover-content", "Enter"],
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

test("current-page strokes draw in, tooltips grow and the spinner etches", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/spinner");
  const current = page.locator(".component-nav a[aria-current]");
  await expect(current).toHaveCount(1);
  expect(await current.evaluate((link) => getComputedStyle(link, "::after").animationName)).toBe(
    "draw-y",
  );
  const spinner = page.locator('[data-slot="spinner"]').first();
  await expect(spinner).toHaveCSS("animation-name", "runic-spin");
  await expect(spinner.locator(".runic-spinner-arc")).toHaveCSS("animation-name", "runic-etch");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(spinner).toHaveCSS("animation-name", "none");
  expect(await current.evaluate((link) => getComputedStyle(link, "::after").animationName)).toBe(
    "none",
  );
});

// Records every stroke glide the page starts, by item label.
async function recordGlides(page: import("@playwright/test").Page) {
  await page.addInitScript(() => {
    const log: string[] = [];
    Object.assign(window, { glides: log });
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (keyframes, options) {
      if (typeof options === "object" && options?.pseudoElement === "::after") {
        log.push(this.textContent?.trim() ?? "");
      } else if (this.matches('[data-slot="radio-group-indicator"]')) {
        log.push(`radio ${this.closest("label")?.textContent?.trim() ?? ""}`);
      }
      return animate.call(this, keyframes, options);
    };
  });
}
const glides = (page: import("@playwright/test").Page) =>
  page.evaluate(() => (window as unknown as { glides: string[] }).glides);

test("the state stroke travels to the newly current item", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/pagination");
  const pages = page.getByRole("navigation", { name: "Departures" });
  await pages.getByRole("link", { name: "Page 2" }).click();
  await expect.poll(() => glides(page)).toContain("2");
  await pages.getByRole("link", { name: "Page 3" }).press("Enter");
  await expect.poll(() => glides(page)).toContain("3");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await pages.getByRole("link", { name: "Page 1" }).click();
  await expect(pages.getByRole("link", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  expect(await glides(page)).not.toContain("1");
});

test("theme segments glide, but a restored setting does not", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/theming");
  await page.waitForTimeout(300);
  expect(await glides(page)).toEqual([]);
  await page.getByRole("button", { name: "Pill" }).click();
  await expect.poll(() => glides(page)).toContain("Pill");
});

test("the sidebar stroke travels to the next page", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/button");
  await page.locator(".component-nav").getByRole("link", { name: "Checkbox" }).click();
  await expect(page).toHaveURL(/checkbox$/);
  await expect.poll(() => glides(page)).toContain("Checkbox");
});

test("a skeleton waits with one faint stroke instead of pulsing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/skeleton");
  const skeleton = page.locator('[data-slot="skeleton"]').first();
  await expect(skeleton).toHaveCSS("animation-name", "none");
  expect(await skeleton.evaluate((node) => getComputedStyle(node, "::after").animationName)).toBe(
    "runic-scan",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await skeleton.evaluate((node) => getComputedStyle(node, "::after").animationName)).toBe(
    "none",
  );
});

test("the radio dot travels to the newly checked radio as a stroke", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/radio-group");
  const group = page.getByRole("radiogroup", { name: "Delivery schedule" });
  await group.getByRole("radio", { name: "Monthly" }).click();
  await expect.poll(() => glides(page)).toContain("radio Monthly");
  // Arrow keys check the next radio, and the dot follows the same way.
  await page.keyboard.press("ArrowUp");
  await expect(group.getByRole("radio", { name: "Weekly" })).toBeChecked();
  await expect.poll(() => glides(page)).toContain("radio Weekly");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await group.getByRole("radio", { name: "Daily" }).click();
  await expect(group.getByRole("radio", { name: "Daily" })).toBeChecked();
  expect(await glides(page)).not.toContain("radio Daily");
});

test("the section being read carries a stroke that follows the scroll", async ({ page }) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1280, height: 700 });
  await page.goto("/docs/v0/theming");
  const toc = page.getByRole("complementary", { name: "On this page" });
  const current = toc.locator('a[aria-current="location"]');
  await expect(current).toHaveCount(1);
  const first = await current.textContent();
  await expect(current.evaluate((link) => getComputedStyle(link, "::after").width)).resolves.toBe(
    "2px",
  );
  await page.mouse.move(400, 400);
  for (let step = 0; step < 6; step++) await page.mouse.wheel(0, 500);
  await expect.poll(() => current.textContent()).not.toBe(first);
  await expect.poll(async () => (await glides(page)).length).toBeGreaterThan(0);
  // Following a link marks its section as well.
  const last = toc.getByRole("link").last();
  await last.click();
  await expect(last).toHaveAttribute("aria-current", "location");
});

test("a selected table row adds the leading stroke to its tint", async ({ page }) => {
  await page.goto("/docs/v0/components/table");
  const stroke = (name: string) =>
    page
      .getByRole("row", { name: new RegExp(name) })
      .locator("td")
      .first()
      .evaluate((cell) => getComputedStyle(cell, "::after").scale);
  await expect.poll(() => stroke("Trondheim")).toBe("1");
  await expect.poll(() => stroke("Oslo")).toBe("1 0");
  await page.getByRole("checkbox", { name: "Compare Oslo" }).click();
  await expect.poll(() => stroke("Oslo")).toBe("1");
});

test("progress draws one stroke along a hairline", async ({ page }) => {
  await page.goto("/docs/v0/components/progress");
  const bar = page.getByRole("progressbar", { name: "Map download" });
  await expect(bar.locator('[data-slot="progress-track"]')).toHaveCSS("height", "2px");
  await expect(bar.locator('[data-slot="progress-track"]')).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(bar.locator('[data-slot="progress-indicator"]')).toHaveCSS(
    "background-color",
    fjord,
  );
});

test("checked menu items and selected options carry the leading stroke, not a check", async ({
  page,
}) => {
  await recordGlides(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const stroke = (item: import("@playwright/test").Locator) =>
    item.evaluate((el) => getComputedStyle(el, "::after").scale);
  await page.goto("/docs/v0/components/dropdown-menu");
  await page.getByRole("button", { name: "Map layers" }).click();
  const rail = page.getByRole("menuitemcheckbox", { name: "Rail lines" });
  const ferry = page.getByRole("menuitemcheckbox", { name: "Ferry routes" });
  await expect(rail).toHaveAttribute("aria-checked", "true");
  await expect.poll(() => stroke(rail)).toBe("1");
  await expect.poll(() => stroke(ferry)).toBe("1 0");
  await expect(rail.locator("svg")).toHaveCount(0);
  await ferry.press("Space");
  await expect(ferry).toHaveAttribute("aria-checked", "true");
  await expect.poll(() => stroke(ferry)).toBe("1");
  // A single choice moves its stroke to the new item.
  const satellite = page.getByRole("menuitemradio", { name: "Satellite" });
  await expect.poll(() => stroke(page.getByRole("menuitemradio", { name: "Terrain" }))).toBe("1");
  await satellite.click();
  await expect(satellite).toHaveAttribute("aria-checked", "true");
  await expect.poll(() => stroke(satellite)).toBe("1");
  await expect.poll(() => glides(page)).toContain("Satellite");
  await page.keyboard.press("Escape");
  await page.goto("/docs/v0/components/select");
  await page.getByRole("combobox").first().click();
  const selected = page.locator('[data-slot="select-item"][data-selected]');
  await expect(selected).toHaveCount(1);
  await expect.poll(() => stroke(selected)).toBe("1");
  await expect(selected.locator("svg")).toHaveCount(0);
});

test("a checked radio etches its ring, and the ring takes the ink on keyboard focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/docs/v0/components/radio-group");
  const group = page.getByRole("radiogroup", { name: "Delivery schedule" });
  const weekly = group.getByRole("radio", { name: "Weekly" });
  const monthly = group.getByRole("radio", { name: "Monthly" });
  const ring = (radio: import("@playwright/test").Locator) =>
    radio.locator(".runic-radio-ring circle");
  await expect(weekly).toBeChecked();
  await expect(ring(weekly)).toHaveCSS("stroke-dashoffset", "0px");
  await expect(ring(weekly)).toHaveCSS("stroke", fjord);
  await expect(ring(weekly)).toHaveCSS("stroke-width", "2px");
  await expect(ring(monthly)).toHaveCSS("stroke-dashoffset", "1px");
  await expect(weekly.locator("svg")).toHaveCSS("transition-property", "stroke-dashoffset");
  await monthly.click();
  await expect(ring(monthly)).toHaveCSS("stroke-dashoffset", "0px");
  await expect(ring(weekly)).toHaveCSS("stroke-dashoffset", "1px");
  // Keyboard focus never uses the accent: the checked ring turns ink.
  await page.keyboard.press("ArrowUp");
  await expect(weekly).toBeChecked();
  await expect(weekly).toBeFocused();
  await expect(ring(weekly)).not.toHaveCSS("stroke", fjord);
  await expect(weekly.locator('[data-slot="radio-group-indicator"]')).toHaveCSS(
    "background-color",
    fjord,
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(weekly.locator("svg")).toHaveCSS("transition-duration", "0s");
});

test("in forced colours the radio ring and dot share the highlight colour", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/docs/v0/components/radio-group");
  const weekly = page.getByRole("radio", { name: "Weekly" });
  const stroke = await weekly
    .locator(".runic-radio-ring circle")
    .evaluate((circle) => getComputedStyle(circle).stroke);
  await expect(weekly.locator('[data-slot="radio-group-indicator"]')).toHaveCSS(
    "background-color",
    stroke,
  );
});
