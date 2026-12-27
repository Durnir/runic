import { expect, type Locator, type Page, test } from "@playwright/test";

const root = "/docs/v0/components/";
const corners = ["top-left", "top-right", "bottom-right", "bottom-left"] as const;

/** Radius and corner shape for each physical corner. */
async function geometry(locator: Locator) {
  return locator.evaluate((el, names) => {
    const style = getComputedStyle(el);
    return names.map((corner) => style.getPropertyValue(`border-${corner}-radius`));
  }, corners);
}

const all = (radius: string) => corners.map(() => radius);

test("no corner is bevelled or clipped", async ({ page }) => {
  await page.goto("/docs/v0");
  const shaped = await page.evaluate(
    () =>
      [...document.querySelectorAll("*")].filter((el) => {
        const style = getComputedStyle(el);
        const shape = style.getPropertyValue("corner-top-left-shape");
        // Chromium serialises round as superellipse(1); other browsers omit the property.
        return !["", "round", "superellipse(1)"].includes(shape);
      }).length,
  );
  expect(shaped).toBe(0);
});

test("nothing is drawn as a diamond", async ({ page }) => {
  for (const path of ["/docs/v0", "/docs/v0/theming", `${root}kbd`, `${root}breadcrumb`]) {
    await page.goto(path);
    const turned = await page.evaluate(() => {
      const quarter = (style: CSSStyleDeclaration) => {
        if (style.rotate !== "none" && Math.abs(Number.parseFloat(style.rotate)) % 90 === 45)
          return true;
        if (style.transform === "none") return false;
        const m = new DOMMatrix(style.transform);
        return Math.abs(Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI)) % 90 === 45;
      };
      const found: string[] = [];
      for (const el of document.querySelectorAll("body *")) {
        for (const pseudo of [null, "::before", "::after"]) {
          const style = getComputedStyle(el, pseudo);
          if (pseudo && style.content === "none") continue;
          if (quarter(style)) found.push(`${el.tagName}.${el.className}${pseudo ?? ""}`);
        }
      }
      return found;
    });
    expect(turned, path).toEqual([]);
  }
});

test("corners are sharp by default: square buttons, barely rounded surfaces", async ({ page }) => {
  await page.goto(`${root}button`);
  await expect(page.locator("html")).toHaveAttribute("data-runic-corners", "sharp");
  expect(await geometry(page.getByRole("button", { name: "Primary" }))).toEqual(all("0px"));
  await page.goto(`${root}card`);
  expect(await geometry(page.locator('[data-slot="card"]').first())).toEqual(all("2px"));
});

test("controls are flat: no carved or raised edges", async ({ page }) => {
  await page.goto("/docs/v0");
  const flat = /^(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px inset)$/;
  const bicycle = page.getByRole("button", { name: "Bicycle" });
  await expect(bicycle).toHaveAttribute("aria-pressed", "true");
  await expect(bicycle).toHaveCSS("box-shadow", flat);
  const book = page.getByRole("button", { name: "Book crossing" });
  await expect(book).toHaveCSS("box-shadow", flat);
  await expect(book).toHaveCSS("background-image", "none");
  await expect(page.getByRole("combobox", { name: "Passengers" })).toHaveCSS("box-shadow", flat);
});

test("the selected option in a list carries a leading stroke", async ({ page }) => {
  await page.goto(`${root}select`);
  await page.locator("article").getByRole("combobox").first().click();
  const stroke = (name: string) =>
    page.getByRole("option", { name }).evaluate((el) => {
      const after = getComputedStyle(el, "::after");
      return { content: after.content, width: after.width, scale: after.scale };
    });
  await expect.poll(async () => (await stroke("Bergen")).scale).toBe("1");
  expect(await stroke("Bergen")).toMatchObject({ content: '""', width: "2px" });
  expect((await stroke("Oslo")).scale).toBe("1 0");
});

test("the docs sidebar marks the current page with a leading stroke", async ({ page }) => {
  await page.goto(`${root}button`);
  const current = page.locator('.component-nav a[aria-current="page"]');
  await expect(current).toHaveText("Button");
  const after = await current.evaluate((el) => {
    const style = getComputedStyle(el, "::after");
    return { content: style.content, width: style.width, left: style.left };
  });
  expect(after).toEqual({ content: '""', width: "2px", left: "2px" });
});

test("icons have square ends and sharp joins, and section labels are mono capitals", async ({
  page,
}) => {
  await page.goto("/docs/v0/theming");
  const icon = page.locator("main svg.tabler-icon").first();
  await expect(icon).toHaveCSS("stroke-linecap", "butt");
  await expect(icon).toHaveCSS("stroke-linejoin", "miter");
  const legend = page.locator(".controls legend").first();
  await expect(legend).toHaveCSS("text-transform", "uppercase");
  await expect(legend).toHaveCSS("font-family", /Commit Mono/);
});

test("the corners preset sets surface and button radii", async ({ page }) => {
  await page.goto("/docs/v0");
  const card = page.locator('[data-slot="card"]').first();
  const button = page.getByRole("button", { name: "Book crossing" });
  const html = page.locator("html");
  for (const [preset, surface, control] of [
    ["pill", "12px", "9999px"],
    ["sharp", "2px", "0px"],
    ["rounded", "8px", "6px"],
  ] as const) {
    await html.evaluate((el, value) => el.setAttribute("data-runic-corners", value), preset);
    expect(await geometry(card)).toEqual(all(surface));
    expect(await geometry(button)).toEqual(all(control));
  }
});

test("the corners choice on the theming page is saved", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const choices = page.getByRole("group", { name: "Corners" });
  await expect(choices.getByRole("button")).toHaveText(["Sharp", "Rounded", "Pill"]);
  await expect(choices.getByRole("button", { name: "Sharp" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await choices.getByRole("button", { name: "Rounded" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-runic-corners", "rounded");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-runic-corners", "rounded");
  await expect(choices.getByRole("button", { name: "Rounded" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await choices.getByRole("button", { name: "Pill" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-runic-corners", "pill");
});

test("checkbox and switch follow the radii and radio is round", async ({ page }) => {
  await page.goto(`${root}checkbox`);
  for (const radius of await geometry(page.getByRole("checkbox", { name: "Email updates" })))
    expect(Number.parseFloat(radius)).toBeCloseTo(2 / 3, 1);
  await page.goto(`${root}switch`);
  const toggle = page.getByRole("switch", { name: "Automatic backups" });
  expect(await geometry(toggle)).toEqual(all("0px"));
  expect(await geometry(toggle.locator('[data-slot="switch-thumb"]'))).toEqual(all("0px"));
  await page.goto(`${root}radio-group`);
  const radio = page.getByRole("radio", { name: "Weekly" });
  await expect(radio).toHaveCSS("rotate", "none");
  // Fully round: every radius at least half the box.
  for (const radius of await geometry(radio))
    expect(Number.parseFloat(radius)).toBeGreaterThanOrEqual(8);
  const dot = radio.locator('[data-slot="radio-group-indicator"]');
  for (const radius of await geometry(dot))
    expect(Number.parseFloat(radius)).toBeGreaterThanOrEqual(3);
});

test.describe("coarse pointers", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  /** The larger of the element's box and an absolutely positioned hit-area pseudo. */
  const target = (locator: Locator) =>
    locator.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const after = getComputedStyle(el, "::after");
      const hit =
        after.content !== "none" && after.position === "absolute"
          ? [Number.parseFloat(after.width), Number.parseFloat(after.height)]
          : [0, 0];
      return { width: Math.max(box.width, hit[0]), height: Math.max(box.height, hit[1]) };
    });
  const scene = (page: Page) =>
    page.locator(".example").filter({ has: page.getByRole("button", { name: "Book crossing" }) });

  test("controls offer at least 44px targets", async ({ page }) => {
    await page.goto("/docs/v0");
    expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)).toBe(true);
    const ferry = scene(page);
    for (const control of [
      ferry.getByRole("button", { name: "Book crossing" }),
      ferry.getByRole("button", { name: "Save for later" }),
      ferry.getByRole("tab", { name: "Return" }),
      ferry.getByRole("radio").first(),
      ferry.getByRole("button", { name: "Car" }),
      ferry.getByRole("combobox", { name: "Passengers" }),
      ferry.getByRole("switch", { name: "Flexible ticket" }),
    ]) {
      const size = await target(control);
      expect(Math.min(size.width, size.height), await control.innerText()).toBeGreaterThanOrEqual(
        44,
      );
    }
    await page.goto(`${root}pagination`);
    const link = page
      .getByRole("navigation", { name: "Departures" })
      .getByRole("link", { name: "Page 2" });
    const size = await target(link);
    expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(44);
  });

  test("checkbox offers a 44px target", async ({ page }) => {
    await page.goto("/docs/v0");
    const size = await target(scene(page).getByRole("checkbox", { name: "Breakfast" }));
    expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(44);
  });
});

test("controls cast no outer shadow, except the slider grip", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  await page.getByRole("button", { name: "Save changes" }).waitFor();
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
    const shadows = await page.evaluate(() => {
      // Split on commas outside colour functions.
      const layers = (value: string) => (value === "none" ? [] : value.split(/,(?![^(]*\))/));
      const visible = (layer: string) => {
        const colour = layer.match(/rgba?\([^)]*\)/)?.[0] ?? "";
        const lengths = (layer.replace(colour, "").match(/-?[\d.]+px/g) ?? []).map(
          Number.parseFloat,
        );
        return !/rgba\([^)]*,\s*0\)/.test(colour) && lengths.some((n) => n !== 0);
      };
      return [...document.querySelectorAll<HTMLElement>(".runic-control:not(.runic-grip)")]
        .map((el) => ({
          el: el.outerHTML.slice(0, 100),
          outer: layers(getComputedStyle(el).boxShadow).filter(
            (layer) => !layer.includes("inset") && visible(layer),
          ),
        }))
        .filter((entry) => entry.outer.length);
    });
    expect(shadows).toEqual([]);
  }
  // The grip keeps a small cast shadow so it reads as something to hold.
  await expect(page.locator(".runic-grip").first()).toHaveCSS(
    "box-shadow",
    /\d+px \d+px \d+px 0px(?!.*inset)/,
  );
});

test("docs chrome stays isolated from the library's state styles", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const swatches = page.locator(".swatches button");
  await expect(swatches).toHaveCount(7);
  const pressed = page.locator('.swatches button[aria-pressed="true"]');
  await expect(pressed).toHaveCount(1);
  for (const swatch of [pressed, swatches.filter({ hasNot: page.locator("svg") }).first()]) {
    expect(await swatch.evaluate((el) => getComputedStyle(el, "::after").content)).toBe("none");
    await expect(swatch).toHaveCSS("box-shadow", "rgba(0, 0, 0, 0) 0px 0px 0px 0px inset");
  }
  // Preview and Code keep the toolbar's own underline rather than the library bar.
  const preview = page.locator(".toolbar").getByRole("button", { name: "Preview" });
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  const underline = await preview.evaluate((el) => {
    const after = getComputedStyle(el, "::after");
    return { content: after.content, bottom: after.bottom, height: after.height };
  });
  expect(underline).toEqual({ content: '""', bottom: "-1px", height: "2px" });
  const slots = await page.evaluate(
    () =>
      document.querySelectorAll(
        ":is(header, .drawer, .find, .segments, .swatches, .toolbar) :is([data-slot]), :is(.segments, .swatches, .toolbar)[data-slot]",
      ).length,
  );
  expect(slots).toBe(0);
});

type Rgb = [number, number, number];
function luminance([r, g, b]: Rgb) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}
function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("every accent preset keeps 4.5:1 signal contrast in both themes", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const presets = await page
    .locator(".swatches button")
    .evaluateAll((buttons) => buttons.map((b) => b.getAttribute("data-runic-accent") ?? ""));
  expect(presets).toHaveLength(7);
  const surfaces = ["background", "surface", "popover", "inlay"] as const;
  // Each probe carries the theme class and preset itself, as the root element does.
  type Row = { preset: string; theme: string } & Record<(typeof surfaces)[number] | "signal", Rgb>;
  const results = (await page.evaluate(
    ({ presets, tokens }) => {
      const probe = document.createElement("div");
      document.body.append(probe);
      const read = (token: string) => {
        probe.style.color = `var(--runic-${token})`;
        return (
          getComputedStyle(probe)
            .color.match(/[\d.]+/g)
            ?.slice(0, 3)
            .map(Number) ?? []
        );
      };
      const out = [];
      for (const theme of ["light", "dark"]) {
        for (const preset of presets) {
          probe.className = theme === "dark" ? "dark" : "";
          probe.dataset.runicAccent = preset;
          out.push({ preset, theme, ...Object.fromEntries(tokens.map((t) => [t, read(t)])) });
        }
      }
      probe.remove();
      return out;
    },
    { presets, tokens: ["signal", ...surfaces] },
  )) as Row[];
  expect(results).toHaveLength(14);
  const failures: string[] = [];
  for (const entry of results) {
    for (const surface of surfaces) {
      const ratio = contrast(entry.signal, entry[surface]);
      if (ratio < 4.5)
        failures.push(`${entry.preset}/${entry.theme} vs ${surface}: ${ratio.toFixed(2)}`);
    }
  }
  expect(failures).toEqual([]);
  // Light and dark resolve to different signals, so the probe really switched themes.
  expect(results[0].signal).not.toEqual(results[7].signal);
});
