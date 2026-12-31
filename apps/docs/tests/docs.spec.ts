import { readdirSync } from "node:fs";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Locator, test } from "@playwright/test";

test("opens the current major and keeps search and links within it", async ({ page }) => {
  await page.goto("/docs");
  await expect(page).toHaveURL(/\/docs\/v0$/);
  await page.getByRole("button", { name: "Docs version v0" }).click();
  await expect(page.getByText("v0 (current)")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Search docs" }).click();
  await page.getByRole("searchbox").fill("Button");
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /Button/ })
    .click();
  await expect(page).toHaveURL(/\/docs\/v0\/components\/button$/);
  const demo = page.locator(".example").first();
  await demo.getByRole("button", { name: "Primary" }).press("Enter");
  await expect(demo.getByRole("status")).toHaveText("Primary pressed");
  await demo.getByText("Code", { exact: true }).click();
  await expect(demo.locator("pre")).toContainText('from "@durnir/rushui"');
  expect((await page.goto("/docs/v999"))?.status()).toBe(404);
});

test("mobile navigation and theme", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Theming" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Theming");
  await page.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

const folder = (name: string) =>
  readdirSync(`content/docs/v0/${name}`)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => `/${name}/${file.slice(0, -4)}`);
for (const path of [
  "",
  ...folder("foundations"),
  ...folder("components"),
  "/installation",
  "/theming",
  "/changelog",
]) {
  test(`v0${path} automated accessibility`, async ({ page }) => {
    await page.goto(`/docs/v0${path}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const colorScheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme });
      await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) }))).toEqual(
        [],
      );
    }
  });
}

test("reduced motion keeps the home scene usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/docs/v0");
  const book = page.getByRole("button", { name: "Book crossing" });
  const scene = page.locator(".example").filter({ has: book });
  await expect(book).toHaveCSS("transition-duration", "0s");
  await book.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Confirm your crossing" });
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveCSS("transition-duration", "0s");
  await dialog.getByRole("button", { name: "Confirm booking" }).press("Enter");
  await expect(dialog).toBeHidden();
  await expect(scene.getByRole("status")).toHaveText(
    "Crossing booked for 2 passengers. Your tickets are on their way.",
  );
});

test("accents stay independent of ink actions and persist across pages", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const action = page.getByRole("button", { name: "Save changes" });
  const link = page.getByRole("button", { name: "View code" });
  const choose = async (name: string) => page.getByRole("button", { name, exact: true }).click();
  await expect(action).toHaveCSS("background-color", "rgb(34, 39, 42)");
  await expect(link).toHaveCSS("color", "rgb(36, 95, 134)");
  await choose("Teal");
  await expect(link).toHaveCSS("color", "rgb(22, 100, 110)");
  await expect(action).toHaveCSS("background-color", "rgb(34, 39, 42)");
  await choose("Accent");
  await expect(action).toHaveCSS("background-color", "rgb(22, 100, 110)");
  await choose("Dark");
  await expect(action).toHaveCSS("background-color", "rgb(159, 216, 222)");
  await choose("Code");
  await expect(page.locator(".snippet pre")).toContainText('data-rush-accent="teal"');
  await page.goto("/docs/v0/components/button");
  await expect(page.getByRole("button", { name: "Primary" })).toHaveCSS(
    "background-color",
    "rgb(159, 216, 222)",
  );
  await page.goto("/docs/v0/theming");
  await choose("Reset");
  await expect(action).toHaveCSS("background-color", "rgb(34, 39, 42)");
  await expect(link).toHaveCSS("color", "rgb(36, 95, 134)");
  expect(errors).toEqual([]);
});

test("header controls float over a gradient blur instead of a bar", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const header = page.locator("header");
  const blur = () =>
    header.evaluate((el) => {
      const layer = getComputedStyle(el, "::after");
      return { opacity: layer.opacity, filter: layer.backdropFilter, mask: layer.maskImage };
    });
  await expect.poll(async () => (await blur()).opacity).toBe("0");
  await page.mouse.wheel(0, 700);
  await expect(header).toHaveAttribute("data-scrolled", "true");
  await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(header).toHaveCSS("border-bottom-width", "0px");
  await expect.poll(async () => (await blur()).opacity).toBe("1");
  expect((await blur()).filter).toContain("blur");
  expect((await blur()).mask).toContain("linear-gradient");
  await expect(header.locator(".bar nav")).toHaveCSS("backdrop-filter", /blur/);
  await page.emulateMedia({ contrast: "more" });
  await expect(header).toHaveCSS("border-bottom-width", "1px");
  await expect(header).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});

test("component pages group the sidebar from frontmatter and generate their API reference", async ({
  page,
}) => {
  await page.goto("/docs/v0/components/checkbox");
  const sidebar = page.getByRole("navigation", { name: "Components" });
  await expect(sidebar.locator("h2")).toHaveText([
    "Actions",
    "Forms",
    "Navigation",
    "Disclosure",
    "Overlays",
    "Feedback",
    "Data display",
    "Rosters and schedules",
  ]);
  await expect(
    page
      .getByRole("navigation", { name: "Documentation" })
      .getByRole("link", { name: "Components" }),
  ).toHaveAttribute("href", "/docs/v0/components/button");
  await expect(page.locator(".import code")).toHaveText(
    'import { Checkbox } from "@durnir/rushui";',
  );
  const part = page.locator("details", { has: page.locator("#api-Checkbox") });
  await expect(part).toHaveAttribute("open", "");
  await expect(part.locator("h3")).toHaveText("Checkbox<span>");
  const indeterminate = part.getByRole("row", { name: /^indeterminate/ });
  await expect(indeterminate.getByRole("cell").nth(1)).toHaveText("boolean");
  await expect(indeterminate.getByRole("cell").nth(2)).toHaveText("false");
  await expect(
    page.locator(".reference > p").getByRole("link", { name: "Checkbox" }),
  ).toHaveAttribute("href", "https://base-ui.com/react/components/checkbox");
  await expect(page.locator(".keyboard kbd kbd")).toHaveText(["Space", "Tab", "Shift", "Tab"]);

  // A compound component lists every part, closed until a reader opens one.
  await page.goto("/docs/v0/components/dropdown-menu");
  const item = page.locator("details", { has: page.locator("#api-DropdownMenuItem") });
  await expect(page.locator(".reference details")).toHaveCount(16);
  await expect(page.locator(".reference details[open]")).toHaveCount(0);
  await item.locator("summary").press("Enter");
  await expect(item.getByRole("row", { name: /^inset/ })).toBeVisible();
  await expect(item.getByRole("row", { name: /^className/ })).toHaveCount(0);
});

test("the light canvas matches the page all the way to the end", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect
    .poll(() =>
      page.evaluate(
        () => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1,
      ),
    )
    .toBe(true);
  await expect(page.locator("html")).toHaveCSS("background-color", "rgb(238, 240, 236)");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(238, 240, 236)");
});

test("code is set in Commit Mono", async ({ page }) => {
  await page.goto("/docs/v0/installation");
  const code = page.locator("article code").first();
  await expect(code).toHaveCSS("font-family", /Commit Mono/);
  const fonts = await code.evaluate(async (el) => {
    const family = getComputedStyle(el).fontFamily.split(",")[0].trim();
    const loaded = await document.fonts.load(`16px ${family}`, el.textContent ?? "");
    return {
      faces: loaded.map((face) => face.family),
      check: document.fonts.check(`16px ${family}`, el.textContent ?? ""),
    };
  });
  expect(fonts.faces.join()).toMatch(/Commit Mono/);
  expect(fonts.check).toBe(true);
});

test("header nav links use the button radius and the current page is a tint with a stroke", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const links = page.locator("header .bar nav a");
  for (const link of await links.all()) {
    await expect(link).toHaveCSS("border-top-left-radius", "0px");
  }
  const current = links.and(page.locator('[aria-current="page"]'));
  await expect(current).toHaveText("Theming");
  await expect(current).toHaveCSS("background-color", "rgb(217, 221, 213)");
  await expect(current).toHaveCSS("color", "rgb(34, 39, 42)");
  const bar = await current.evaluate((el) => {
    const after = getComputedStyle(el, "::after");
    return { content: after.content, background: after.backgroundColor, height: after.height };
  });
  expect(bar).toEqual({ content: '""', background: "rgb(36, 95, 134)", height: "2px" });
  const other = links.filter({ hasText: "Installation" });
  await expect(other).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  expect(await other.evaluate((el) => getComputedStyle(el, "::after").content)).toBe("none");
});

/** Whether an item's `::after` stroke is drawn at full size. */
const stroked = (item: Locator) =>
  item.evaluate((element) => {
    const size = (value: string) =>
      value.endsWith("%") ? Number.parseFloat(value) / 100 : Number.parseFloat(value);
    const [x = "", y = x] = getComputedStyle(element, "::after").scale.split(" ");
    return size(x) > 0.5 && size(y) > 0.5;
  });

test("the design language page shows each rule with live components", async ({ page }) => {
  await page.goto("/docs/v0/foundations/design-language");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Design language");
  await expect(page.getByRole("link", { name: "Foundations", exact: true })).toHaveAttribute(
    "href",
    "/docs/v0/foundations/design-language",
  );
  // A section with one page has no sidebar yet.
  await expect(page.locator(".component-nav")).toHaveCount(0);

  // Specimens are frozen and hidden from assistive technology; their
  // captions carry the meaning. Only the on states draw a stroke.
  const specimen = page.locator(".specimen-states");
  await expect(specimen).toHaveAttribute("aria-hidden", "true");
  for (const [label, on] of [
    ["Rest", false],
    ["Hover", false],
    ["Keyboard focus", false],
    ["On", true],
    ["On and focused", true],
  ] as const) {
    const cell = specimen.locator(`[data-state-label="${label}"]`);
    expect(await stroked(cell.locator('[data-slot="toggle"]'))).toBe(on);
    expect(await stroked(cell.locator('[data-slot="toggle-group-item"]'))).toBe(on);
  }
  await expect(
    specimen.locator('[data-state-label="Keyboard focus"] [data-slot="toggle"]'),
  ).toHaveCSS("box-shadow", /inset/);

  const view = page.getByRole("group", { name: "Timetable view" });
  await view.getByRole("button", { name: "Day" }).click();
  await expect(view.getByRole("button", { name: "Day" })).toHaveAttribute("aria-pressed", "true");
  await expect(view.getByRole("button", { name: "Week" })).toHaveAttribute("aria-pressed", "false");

  // The build-your-own navigation follows the same rules.
  const nav = page.getByRole("navigation", { name: "Timetable" });
  const arrivals = nav.getByRole("link", { name: "Arrivals" });
  await arrivals.click();
  await expect(arrivals).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Departures" })).not.toHaveAttribute("aria-current");
  await expect.poll(() => stroked(arrivals)).toBe(true);
  expect(await stroked(nav.getByRole("link", { name: "Departures" }))).toBe(false);
  await page.keyboard.press("Tab");
  const disruptions = nav.getByRole("link", { name: "Disruptions" });
  await expect(disruptions).toBeFocused();
  await expect(disruptions).toHaveCSS("box-shadow", /inset/);
  await page.keyboard.press("Enter");
  await expect(disruptions).toHaveAttribute("aria-current", "page");
  await expect.poll(() => stroked(disruptions)).toBe(true);

  // Strokes grow and retract on their own, except while one travels.
  await expect(nav).not.toHaveAttribute("data-rush-glide");
  const transition = () =>
    disruptions.evaluate((element) => {
      const style = getComputedStyle(element, "::after");
      return `${style.transitionProperty} ${style.transitionDuration}`;
    });
  expect(await transition()).toBe("scale 0.16s");
  await nav.evaluate((element) => element.setAttribute("data-rush-glide", ""));
  expect((await transition()).startsWith("none")).toBe(true);
  await nav.evaluate((element) => element.removeAttribute("data-rush-glide"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await transition()).endsWith(" 0s")).toBe(true);
});
