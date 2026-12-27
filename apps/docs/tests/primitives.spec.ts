import { expect, test } from "@playwright/test";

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

test("selects a port and filters destinations", async ({ page }) => {
  await page.goto(`${root}select`);
  const port = page.locator("article").getByRole("combobox");
  await port.press("Space");
  await expect(page.getByRole("option", { name: "Bergen" })).toBeVisible();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(port).toHaveText("Tromsø");
  await page.goto(`${root}combobox`);
  const city = page.getByRole("combobox", { name: "Destination" });
  await city.fill("zzz");
  await expect(page.getByText("No matching cities")).toBeVisible();
  await city.fill("berg");
  await expect(page.getByRole("option")).toHaveCount(1);
  await city.press("ArrowDown");
  await city.press("Enter");
  await expect(city).toHaveValue("Bergen");
});

for (const [slug, trigger, role] of [
  ["dialog", "View itinerary", "dialog"],
  ["alert-dialog", "Archive route", "alertdialog"],
  ["sheet", "Route filters", "dialog"],
  ["popover", "Fare details", "dialog"],
  ["dropdown-menu", "Map layers", "menu"],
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
  await page.getByText("Archive route").click();
  await page.getByRole("button", { name: "Archive", exact: true }).click();
  await page.getByText("Restore route").click();
  await expect(page.getByText("Archive route")).toBeVisible();
});
test("changes map layers from the menu", async ({ page }) => {
  await page.goto(`${root}dropdown-menu`);
  await page.getByRole("button", { name: "Map layers" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Ferry routes" }).click();
  await expect(page.getByText("2 of 2 layers visible")).toBeVisible();
});
test("opens a tooltip with an accessible description", async ({ page }) => {
  await page.goto(`${root}tooltip`);
  await page.getByRole("button", { name: "Save route" }).hover();
  await expect(page.getByRole("tooltip")).toHaveText("Add to favourites");
  await expect(page.getByRole("button", { name: "Save route" })).toHaveAccessibleDescription(
    "Add to favourites",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toBeHidden();
});
test("renders separators and navigates between tabs", async ({ page }) => {
  await page.goto(`${root}separator`);
  await expect(page.getByRole("separator")).toHaveCSS("height", "1px");
  await page.goto(`${root}tabs`);
  await expect(page.locator('[data-slot="tabs"]')).toHaveCSS("flex-direction", "column");
  await page.getByRole("tab", { name: "Outbound" }).press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Return" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tabpanel", { name: "Return" })).toHaveText("Oslo to Bergen · 17:30");
});
test("compact navigation keeps example source on screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto(`${root}button`);
  await page.getByLabel("Browse components").selectOption({ label: "Combobox" });
  await expect(page).toHaveURL(`${root}combobox`);
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.locator("article pre")).toContainText("ComboboxInput");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test("opens sections by keyboard and honours reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${root}accordion`);
  const first = page.getByRole("button", { name: "When does boarding start?" });
  const next = page.getByRole("button", { name: "Can I bring a bicycle?" });
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await first.press("Tab");
  await expect(next).toBeFocused();
  await next.press("Enter");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("region", { name: "Can I bring a bicycle?" })).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await next.press("Space");
  await expect(next).toHaveAttribute("aria-expanded", "false");
  await page.goto(`${root}collapsible`);
  const stops = page.getByRole("button", { name: "3 stops" });
  await stops.press("Space");
  await expect(page.getByText("Voss")).toBeVisible();
  await stops.press("Enter");
  await expect(page.getByText("Voss")).toBeHidden();
});

test("moves each slider thumb independently and reports the new range", async ({ page }) => {
  await page.goto(`${root}slider`);
  const low = page.getByRole("slider", { name: "Minimum duration" });
  const high = page.getByRole("slider", { name: "Maximum duration" });
  await low.press("ArrowRight");
  await expect(low).toHaveAttribute("aria-valuetext", "3 hours");
  await high.press("End");
  await expect(high).toHaveValue("12");
  await expect(page.getByText("3–12 h")).toBeVisible();
  await low.press("End");
  await expect(low).toHaveValue("11");
});

test("toggles saved state and navigates joined filters", async ({ page }) => {
  await page.goto(`${root}toggle`);
  const save = page.getByRole("button", { name: "Save route" });
  await save.press("Space");
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await page.goto(`${root}toggle-group`);
  const train = page.getByRole("button", { name: "Train" });
  const ferry = page.getByRole("button", { name: "Ferry" });
  await expect(ferry).toHaveCSS("border-radius", "0px");
  await train.press("ArrowRight");
  await expect(ferry).toBeFocused();
  await ferry.press("Space");
  await expect(ferry).toHaveAttribute("aria-pressed", "false");
  await expect(train).toHaveAttribute("aria-pressed", "true");
});

test("reports completed downloads and shows a stationary spinner under reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${root}progress`);
  const bar = page.getByRole("progressbar", { name: "Map download" });
  const step = page.getByRole("button", { name: "Advance" });
  await expect(bar).toHaveAttribute("aria-valuenow", "60");
  await step.click();
  await step.click();
  await expect(bar).toHaveAttribute("aria-valuenow", "100");
  await expect(step).toBeDisabled();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await page.goto(`${root}spinner`);
  await expect(page.locator('[data-slot="spinner"]')).toHaveCSS("animation-name", "none");
});

test("uses page links and browser history and preserves a versioned breadcrumb", async ({
  page,
}) => {
  await page.goto(`${root}pagination`);
  const pages = page.getByRole("navigation", { name: "Departures" });
  await pages.getByRole("link", { name: "Next" }).click();
  await expect(pages.getByRole("link", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByText(/Oslo to Trondheim/)).toBeVisible();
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
    await expect(separator.locator("svg[data-rune] circle")).toHaveCount(1);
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

test("marks the current page with a lit bar on an inlay, not an ink fill", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(`${root}pagination`);
  const pages = page.getByRole("navigation", { name: "Departures" });
  const current = pages.getByRole("link", { name: "Page 1" });
  const other = pages.getByRole("link", { name: "Page 2" });
  await expect(current).toHaveAttribute("aria-current", "page");
  const bar = (link: typeof current) =>
    link.evaluate((el) => {
      const after = getComputedStyle(el, "::after");
      return { scale: after.scale, background: after.backgroundColor };
    });
  await expect.poll(() => bar(current)).toEqual({ scale: "1", background: "rgb(36, 95, 134)" });
  await expect(current).not.toHaveCSS("background-color", "rgb(42, 38, 34)");
  await expect(current).toHaveCSS("color", "rgb(42, 38, 34)");
  expect((await bar(other)).scale).toBe("0 1");
  await expect(other).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("sets the current page on an inlay", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(`${root}pagination`);
  const current = page
    .getByRole("navigation", { name: "Departures" })
    .getByRole("link", { name: "Page 1" });
  await expect(current).toHaveCSS("background-color", "rgb(226, 220, 207)", { timeout: 2000 });
});
