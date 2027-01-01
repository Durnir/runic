import { readdirSync } from "node:fs";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";
import { token } from "./colour";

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
  // The colours live in the drawer here, since the header has no room for them.
  await page.getByRole("button", { name: "Open navigation" }).click();
  const drawer = page.getByRole("dialog", { name: "Navigation" });
  // The three choices share the row evenly.
  const widths = await drawer
    .getByRole("group", { name: "Colour" })
    .getByRole("button")
    .evaluateAll((buttons) => buttons.map((button) => Math.round(button.clientWidth)));
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
  expect(Math.min(...widths)).toBeGreaterThan(70);
  await drawer.getByRole("button", { name: "Ice", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-rush-theme", "ice");
  await drawer.getByRole("button", { name: "Close navigation" }).click();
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

/** The two tiles of a main button: its label is the ink and its lead is the theme's colour. */
const tiles = (page: Page, name: string) => {
  const button = page.getByRole("button", { name, exact: true });
  return {
    label: button.locator('[data-slot="button-label"]'),
    lead: button.locator('[data-slot="button-lead"]'),
  };
};

test("the docs start in Pine, and a chosen theme follows the reader", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const html = page.locator("html");
  const controls = page.locator(".controls");
  const colour = controls.getByRole("group", { name: "Colour" });
  const save = tiles(page, "Save changes");
  await expect(html).toHaveAttribute("data-rush-theme", "pine");
  await expect(colour.getByRole("button")).toHaveText(["Pine", "Ice", "Your own"]);
  await expect(colour.getByRole("button", { name: "Pine" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(save.label).toHaveCSS("background-color", "rgb(16, 33, 27)");
  await expect(save.lead).toHaveCSS("background-color", "rgb(27, 106, 78)");

  await colour.getByRole("button", { name: "Ice" }).click();
  await expect(html).toHaveAttribute("data-rush-theme", "ice");
  await expect(save.label).toHaveCSS("background-color", "rgb(15, 39, 51)");
  await expect(save.lead).toHaveCSS("background-color", "rgb(159, 220, 242)");
  await controls.getByRole("button", { name: "Clear shade" }).click();
  await expect(save.lead).toHaveCSS("background-color", "rgb(120, 205, 236)");
  await page.locator(".studio").getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.locator(".snippet pre")).toContainText('data-rush-theme="ice-clear"');

  await page.goto("/docs/v0/components/button");
  await expect(tiles(page, "Primary").lead).toHaveCSS("background-color", "rgb(120, 205, 236)");
  await page.goto("/docs/v0/theming");
  await controls.getByRole("button", { name: "Reset" }).click();
  await expect(html).toHaveAttribute("data-rush-theme", "pine");
  await expect(save.lead).toHaveCSS("background-color", "rgb(27, 106, 78)");
  // Dark mode lightens the lead and swaps the label to the light ink.
  await controls.getByRole("button", { name: "Dark", exact: true }).click();
  await expect(save.lead).toHaveCSS("background-color", "rgb(98, 196, 156)");
  await expect(save.label).toHaveCSS("background-color", await token(page, "ink"));
  expect(errors).toEqual([]);
});

test("the header's colour menu works by pointer and keyboard on any page", async ({ page }) => {
  await page.goto("/docs/v0/components/checkbox");
  const html = page.locator("html");
  const menu = page.locator("header").getByRole("button", { name: "Colours" });
  const panel = page.locator(".palette-panel");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await panel.getByRole("button", { name: "Ice", exact: true }).click();
  await expect(html).toHaveAttribute("data-rush-theme", "ice");
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("button", { name: "Pine", exact: true })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(html).toHaveAttribute("data-rush-theme", "pine");
  await page.locator("h1").click();
  await expect(panel).toBeHidden();
});

test("a pair of your own starts from the colours on screen and themes every page", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const controls = page.locator(".controls");
  await controls.getByRole("button", { name: "Ice", exact: true }).click();
  await controls.getByRole("button", { name: "Your own" }).click();
  const ink = controls.getByLabel("Ink");
  const lead = controls.getByLabel("Lead");
  await expect(ink).toHaveValue("#0f2733");
  await expect(lead).toHaveValue("#9fdcf2");
  await ink.fill("#1c1c1f");
  await lead.fill("#ff7a1a");
  await expect(controls.getByText(/^Text reads at 17\.\d to 1 on white\.$/)).toBeVisible();
  await page.locator(".studio").getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.locator(".snippet pre")).toContainText("--rush-theme-lead: #ff7a1a;");
  await page.goto("/docs/v0/components/button");
  const primary = tiles(page, "Primary");
  await expect(primary.label).toHaveCSS("background-color", "rgb(28, 28, 31)");
  await expect(primary.lead).toHaveCSS("background-color", "rgb(255, 122, 26)");
  await page.goto("/docs/v0/theming");
  await ink.fill("#8a8a8a");
  await expect(controls.getByText(/light for body text.*Try a darker one/)).toBeVisible();
  // A named theme drops the pair, and picking the pair again brings it back.
  await controls.getByRole("button", { name: "Pine", exact: true }).click();
  await expect(tiles(page, "Save changes").lead).toHaveCSS("background-color", "rgb(27, 106, 78)");
  await controls.getByRole("button", { name: "Your own" }).click();
  await expect(lead).toHaveValue("#ff7a1a");
});

test("a saved theme is set before the page's scripts run", async ({ page }) => {
  const save = (value: string) =>
    page.evaluate((saved) => localStorage.setItem("rushui-appearance", saved), value);
  await page.goto("/docs/v0");
  const own = { theme: "own", ink: "#1c1c1f", lead: "#ff7a1a" };
  await save(JSON.stringify({ ...own, corners: "rounded", density: "compact" }));
  await page.route("**/_next/static/**/*.js*", (route) => route.abort());
  await page.goto("/docs/v0");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-rush-theme", "own");
  await expect(html).toHaveAttribute("data-rush-corners", "rounded");
  await expect(html).toHaveAttribute("data-rush-density", "compact");
  expect(await token(page, "lead")).toBe("rgb(255, 122, 26)");
  await page.unrouteAll();
  // Storage can hold anything. A retired or broken value falls back to Pine.
  for (const value of [
    "{",
    "null",
    '{"theme":"moss","ink":"red","corners":"cut","density":"tiny"}',
  ]) {
    await save(value);
    await page.goto("/docs/v0");
    await expect(html).toHaveAttribute("data-rush-theme", "pine");
    await expect(html).toHaveAttribute("data-rush-corners", "sharp");
    await expect(html).toHaveAttribute("data-rush-density", "comfortable");
    expect(await token(page, "lead")).toBe("rgb(27, 106, 78)");
  }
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
  // The tiles are opaque, so text passing under the header never shows through.
  await expect(header.locator(".bar nav a").first()).toHaveCSS(
    "background-color",
    await token(page, "muted"),
  );
  await expect(header.getByRole("button", { name: "Colours" })).toHaveCSS(
    "background-color",
    await token(page, "muted"),
  );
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
  const lead = item.locator(".rush-accordion-lead");
  const fill = () => lead.evaluate((node) => getComputedStyle(node).backgroundColor);
  const closed = await fill();
  await item.locator("summary").press("Enter");
  await expect(item.getByRole("row", { name: /^inset/ })).toBeVisible();
  // An open part fills its lead, like the library's accordion.
  await expect.poll(fill).not.toBe(closed);
  await expect(item.getByRole("row", { name: /^className/ })).toHaveCount(0);
});

test("API tables keep every word of a name or type whole", async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const name of ["dropdown-menu", "slot-grid", "accordion"]) {
      await page.goto(`/docs/v0/components/${name}`);
      const cut = await page.locator(".reference").evaluate((reference) => {
        for (const part of reference.querySelectorAll("details")) part.open = true;
        const words: string[] = [];
        for (const code of reference.querySelectorAll("h3 code, td code")) {
          if (code.closest("p, li")) continue;
          const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const text = walker.currentNode as Text;
            for (const match of text.data.matchAll(/[A-Za-z]{2,}/g)) {
              const range = document.createRange();
              range.setStart(text, match.index);
              range.setEnd(text, match.index + match[0].length);
              const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.top)));
              if (lines.size > 1) words.push(match[0]);
            }
          }
        }
        return words;
      });
      expect(cut, `${name} at ${width}px`).toEqual([]);
    }
  }
});

test("the token table shows each colour beside its value", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const table = page.locator(".token-table");
  await expect(table.getByRole("heading", { level: 3 })).toHaveText([
    "Surfaces",
    "Text and controls",
    "Status",
  ]);
  const lead = table.locator("dl > div", { hasText: /^--rush-lead#/ });
  await expect(lead.locator("dd")).toHaveText("#1b6a4e");
  await expect(lead.locator("dt span")).toHaveCSS("background-color", "rgb(27, 106, 78)");
  // Forced colours replace text colours, so the values must not be read from those.
  await page.emulateMedia({ colorScheme: "light", forcedColors: "active" });
  await page.reload();
  await expect(lead.locator("dd")).toHaveText("#1b6a4e");
});

test("a missing page says so and leads back to the docs", async ({ page }) => {
  for (const path of ["/nowhere", "/docs/v0/components/nowhere"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found · RushUI");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  }
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Browse components" })).toHaveAttribute(
    "href",
    "/docs/v0/components/button",
  );
  await main.getByRole("link", { name: "Go to the introduction" }).click();
  await expect(page).toHaveURL("/docs/v0");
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
  await expect(page.locator("html")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 255, 255)");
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

test("header links are tiles, and the current page fills with the lead", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const links = page.locator("header .bar nav a");
  for (const link of await links.all()) {
    await expect(link).toHaveCSS("border-top-left-radius", "3px");
  }
  const current = links.and(page.locator('[aria-current="page"]'));
  await expect(current).toHaveText("Theming");
  await expect(current).toHaveCSS("color", await token(page, "on-lead"));
  const mark = current.locator(".rush-tile-mark");
  await expect(mark).toHaveCSS("background-color", await token(page, "lead"));
  await expect(mark).toHaveCSS("box-shadow", `${await token(page, "ink")} 0px -3px 0px 0px inset`);
  const other = links.filter({ hasText: "Installation" });
  await expect(other).toHaveCSS("background-color", await token(page, "muted"));
  await expect(other.locator(".rush-tile-mark")).toHaveCSS("scale", "0");
});

test("the header fits every width without its tiles touching", async ({ page }) => {
  await page.goto("/docs/v0/components/checkbox");
  for (const width of [320, 360, 390, 768, 1007, 1010, 1119, 1122, 1183, 1186, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const { gaps, end } = await page.evaluate(() => {
      const parts = [
        ...document.querySelectorAll<HTMLElement>(".brand, .picker, .bar nav, .utilities"),
      ]
        .filter((part) => part.offsetWidth)
        .map((part) => part.getBoundingClientRect());
      return {
        gaps: parts.slice(1).map((part, i) => part.left - parts[i].right),
        end: innerWidth - parts[parts.length - 1].right,
      };
    });
    expect(Math.min(...gaps), `gaps at ${width}px`).toBeGreaterThanOrEqual(4);
    expect(end, `edge at ${width}px`).toBeGreaterThanOrEqual(13);
  }
});

test("the search field stays in view while its results scroll", async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 500 });
  await page.goto("/docs/v0");
  await page.keyboard.press("ControlOrMeta+k");
  const field = page.getByRole("searchbox", { name: "Search pages" });
  await expect(field).toBeFocused();
  await expect(field).toHaveCSS("box-shadow", `${await token(page, "ink")} 0px 0px 0px 3px inset`);
  const last = page.locator(".results a").last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
  await expect(field).toBeInViewport();
  await field.fill("zzz");
  await expect(page.locator(".find").getByRole("status")).toContainText("No pages found");
});

test.describe("docs navigation by touch", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 1200, height: 800 } });
  test("every navigation target is at least 44px", async ({ page }) => {
    await page.goto("/docs/v0/components/checkbox");
    const targets = ".bar a, .bar button, .links a, .toc a, .toolbar button, .browse select";
    for (const width of [1200, 390]) {
      await page.setViewportSize({ width, height: 800 });
      const small = await page
        .locator(targets)
        .evaluateAll((items) =>
          (items as HTMLElement[])
            .filter(
              (item) => item.offsetWidth && Math.min(item.offsetWidth, item.offsetHeight) < 44,
            )
            .map((item) => item.getAttribute("aria-label") ?? item.textContent),
        );
      expect(small, `at ${width}px`).toEqual([]);
    }
  });
});

/** Whether a tile's lead fill is drawn at full size. */
const filled = (item: Locator, fill = '[data-slot="tile-mark"]') =>
  item.locator(fill).evaluate((element) => getComputedStyle(element).scale === "1");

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
  // captions carry the meaning. Only the on states fill.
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
    expect(await filled(cell.locator('[data-slot="toggle"]'))).toBe(on);
    expect(await filled(cell.locator('[data-slot="toggle-group-item"]'))).toBe(on);
  }
  await expect(
    specimen.locator('[data-state-label="Keyboard focus"] [data-slot="toggle"]'),
  ).toHaveCSS("outline-width", "3px");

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
  await expect.poll(() => filled(arrivals, "[data-fill]")).toBe(true);
  expect(await filled(nav.getByRole("link", { name: "Departures" }), "[data-fill]")).toBe(false);
  await page.keyboard.press("Tab");
  const disruptions = nav.getByRole("link", { name: "Disruptions" });
  await expect(disruptions).toBeFocused();
  await expect(disruptions).toHaveCSS("outline-width", "3px");
  await expect(disruptions).toHaveCSS("outline-offset", "2px");
  await page.keyboard.press("Enter");
  await expect(disruptions).toHaveAttribute("aria-current", "page");
  await expect.poll(() => filled(disruptions, "[data-fill]")).toBe(true);

  // Fills grow and shrink on their own, except while one travels.
  await expect(nav).not.toHaveAttribute("data-rush-glide");
  const transition = () =>
    disruptions.locator("[data-fill]").evaluate((element) => {
      const style = getComputedStyle(element);
      return `${style.transitionProperty} ${style.transitionDuration}`;
    });
  expect(await transition()).toBe("scale 0.15s");
  await nav.evaluate((element) => element.setAttribute("data-rush-glide", ""));
  expect((await transition()).startsWith("none")).toBe(true);
  await nav.evaluate((element) => element.removeAttribute("data-rush-glide"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await transition()).endsWith(" 0s")).toBe(true);
});
