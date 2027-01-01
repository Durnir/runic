import { expect, type Locator, type Page, test } from "@playwright/test";
import { contrast, paint, type Rgb, token } from "./colour";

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
  for (const path of [
    "/docs/v0",
    "/docs/v0/theming",
    `${root}kbd`,
    `${root}breadcrumb`,
    `${root}avatar`,
  ]) {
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

test("corners are sharp by default: 3px on tiles and surfaces alike", async ({ page }) => {
  await page.goto(`${root}button`);
  await expect(page.locator("html")).toHaveAttribute("data-rush-corners", "sharp");
  const primary = page.getByRole("button", { name: "Primary" });
  expect(await geometry(primary)).toEqual(all("3px"));
  await expect(primary.locator("svg")).toHaveCount(0);
  const iconed = page.getByRole("button", { name: "Confirm booking" });
  await expect(iconed.locator('[data-slot="button-label"]')).toHaveCSS("clip-path", /round 3px/);
  await expect(iconed.locator('[data-slot="button-lead"]')).toHaveCSS("clip-path", /round 2px/);
  await page.goto(`${root}card`);
  expect(await geometry(page.locator('[data-slot="card"]').first())).toEqual(all("3px"));
});

test("avatars follow the corner preset, and a group never overlaps them", async ({ page }) => {
  await page.goto(`${root}avatar`);
  const preview = page.locator(".example").first();
  const group = preview.locator('[data-slot="avatar-group"]');
  const count = group.locator('[data-slot="avatar-group-count"]');
  const badge = preview.locator('[data-slot="avatar-badge"]').first();
  for (const [preset, radius, small] of [
    ["sharp", "3px", "2px"],
    ["rounded", "8px", "2.4px"],
    ["pill", "9999px", "2999.7px"],
  ] as const) {
    await page.evaluate((value) => {
      document.documentElement.dataset.rushCorners = value;
    }, preset);
    for (const part of [
      group.locator('[data-slot="avatar"]').first(),
      group.locator('[data-slot="avatar-fallback"]').first(),
      count,
    ])
      expect(await geometry(part), preset).toEqual(all(radius));
    expect(await geometry(badge), preset).toEqual(all(small));
  }
  // The badge is cut out of the avatar by 2px of what is underneath.
  await expect(badge).toHaveCSS("box-shadow", `${await token(page, "background")} 0px 0px 0px 2px`);
  const boxes = () =>
    group.locator(":scope > *").evaluateAll((els) =>
      els.map((el) => {
        const { left, right, top, width, height } = el.getBoundingClientRect();
        return { left, right, top, width, height };
      }),
    );
  const row = await boxes();
  expect(row).toHaveLength(4);
  for (const [index, box] of row.entries()) {
    expect([box.width, box.height]).toEqual([32, 32]);
    if (index) expect(Math.round(box.left - row[index - 1].right)).toBe(3);
  }
  // In a narrow space they wrap, with the same gap between the lines.
  await group.evaluate((el) => {
    el.style.width = "70px";
  });
  const wrapped = await boxes();
  expect(Math.round(wrapped[2].top - wrapped[0].top)).toBe(35);
});

/** The edges of a button's lead as painted, in pixels from the button's own edges. */
const leadEdges = (button: Locator) =>
  button.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const rtl = getComputedStyle(el).direction === "rtl";
    /** `across` counts from the end of the button and `down` from its top. */
    const hit = (across: number, down: number) =>
      Boolean(
        document
          .elementFromPoint(rtl ? box.left + across : box.right - across, box.top + down)
          ?.closest('[data-slot="button-lead"]'),
      );
    const extent = (length: number, test: (at: number) => boolean) => {
      const on = Array.from({ length: Math.floor(length) }, (_, at) => at).filter((at) =>
        test(at + 0.5),
      );
      return [on[0] ?? -1, on.length] as const;
    };
    const [end, width] = extent(box.width, (at) => hit(at, box.height / 2));
    const [top, height] = extent(box.height, (at) => hit(box.height / 2, at));
    return { end, width, top, height, corner: hit(end + 2, top + 2) };
  });

test("a button's lead sits inside it and grows to its full height on hover", async ({ page }) => {
  await page.goto(`${root}button`);
  const sizes = [
    { name: "sm", height: 36, inset: 3 },
    { name: "md", height: 44, inset: 4 },
    { name: "lg", height: 52, inset: 5 },
  ];
  for (const preset of ["sharp", "rounded", "pill"]) {
    for (const [lang, dir] of [
      ["en", "ltr"],
      ["ar", "rtl"],
    ]) {
      await page.locator("html").evaluate(
        (el, values) => {
          for (const [name, value] of Object.entries(values)) el.setAttribute(name, value ?? "");
        },
        { "data-rush-corners": preset, lang, dir },
      );
      for (const { name, height, inset } of sizes) {
        const button = page.getByRole("button", { name: "Confirm booking" });
        await button.evaluate(
          (el, [size, tall]) => {
            el.dataset.size = size;
            el.style.minHeight = tall;
          },
          [name, `${height}px`],
        );
        await button.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        const label = button.locator('[data-slot="button-label"]');
        expect((await label.boundingBox())?.width).toBe((await button.boundingBox())?.width);
        // At rest the lead is evenly inset and as wide as it is tall. A pill makes it a circle.
        const size = height - 2 * inset;
        const rest = { end: inset, top: inset, width: size, height: size };
        const corner = preset !== "pill";
        const where = `${name} ${preset} ${dir}`;
        await expect.poll(() => leadEdges(button), where).toEqual({ ...rest, corner });
        // On hover it grows evenly until it is as tall as the button, and takes its corners.
        await button.hover();
        await expect
          .poll(() => leadEdges(button), `${where} hover`)
          .toEqual({ end: 0, top: 0, width: height, height, corner: preset === "sharp" });
      }
    }
  }
});

test("a control is a body tile and a lead tile, 3px apart", async ({ page }) => {
  await page.goto(`${root}select`);
  const gap = (body: Locator, lead: Locator) =>
    Promise.all([body.boundingBox(), lead.boundingBox()]).then(
      ([a, b]) => (b?.x ?? 0) - ((a?.x ?? 0) + (a?.width ?? 0)),
    );
  const select = page.locator("article").getByRole("combobox").first();
  expect(await gap(select.locator(".rush-select-body"), select.locator(".rush-field-lead"))).toBe(
    3,
  );
  await page.goto(`${root}radio-group`);
  const option = page.locator(".rush-choice").first();
  expect(await gap(option.locator(".rush-choice-body"), option.getByRole("radio"))).toBe(3);
});

test("controls are flat: no recessed or raised edges", async ({ page }) => {
  await page.goto("/docs/v0");
  // A layer that moves, blurs or spreads has a length other than 0px.
  const raised = /[1-9]\d*px|\.\d+px/;
  const juice = page.getByRole("checkbox", { name: "Orange juice" });
  await expect(juice).toBeChecked();
  await expect(juice).not.toHaveCSS("box-shadow", raised);
  const flat = async (part: Locator) => {
    await expect(part).not.toHaveCSS("box-shadow", raised);
    await expect(part).toHaveCSS("background-image", "none");
  };
  await flat(page.getByRole("button", { name: "Place order" }));
  await expect(page.getByRole("combobox", { name: "People" })).not.toHaveCSS("box-shadow", raised);
  await page.goto(`${root}button`);
  const book = page.getByRole("button", { name: "Confirm booking" });
  for (const part of [book, book.locator("> span").first(), book.locator("> span").last()])
    await flat(part);
});

test("the selected option in a list fills its lead and draws a check", async ({ page }) => {
  await page.goto(`${root}select`);
  await page.locator("article").getByRole("combobox").first().click();
  const lead = (name: string) => page.getByRole("option", { name }).locator(".rush-tile-mark");
  const check = (name: string) => page.getByRole("option", { name }).locator("path");
  await expect(lead("Bar")).toHaveCSS("background-color", await token(page, "lead"));
  await expect(lead("Bar")).toHaveCSS("scale", "1");
  await expect(check("Bar")).toHaveCSS("stroke-dashoffset", "0px");
  await expect(lead("Kitchen")).toHaveCSS("scale", "0");
  await expect(check("Kitchen")).toHaveCSS("stroke-dashoffset", "1px");
});

test("the docs sidebar fills the current page's tile, with an ink edge on its leading side", async ({
  page,
}) => {
  await page.goto(`${root}button`);
  const links = page.locator(".component-nav a");
  const current = links.and(page.locator('[aria-current="page"]'));
  await expect(current).toHaveText("Button");
  const mark = current.locator(".rush-tile-mark");
  await expect(mark).toHaveCSS("background-color", await token(page, "lead"));
  await expect(mark).toHaveCSS("box-shadow", `${await token(page, "ink")} 4px 0px 0px 0px inset`);
  await expect(current).toHaveCSS("color", await token(page, "on-lead"));
  // The others are tiles in the card tint, a gap apart.
  const other = links.filter({ hasText: "Checkbox" });
  await expect(other).toHaveCSS("background-color", await token(page, "card"));
  await expect(other.locator(".rush-tile-mark")).toHaveCSS("scale", "0");
  await expect(page.locator(".links").first()).toHaveCSS("row-gap", "3px");
});

test("icons have square ends and sharp joins, and labels are plain sentence case", async ({
  page,
}) => {
  await page.goto("/docs/v0/theming");
  const icon = page.locator("main svg.tabler-icon").first();
  await expect(icon).toHaveCSS("stroke-linecap", "butt");
  await expect(icon).toHaveCSS("stroke-linejoin", "miter");
  const legend = page.locator(".controls legend").first();
  await expect(legend).toHaveCSS("text-transform", "none");
  await expect(legend).toHaveCSS("font-family", /Archivo/);
});

test("the corners preset sets surface and button radii", async ({ page }) => {
  await page.goto("/docs/v0");
  const card = page.locator('[data-slot="card"]').first();
  const button = page.getByRole("button", { name: "Place order" });
  const html = page.locator("html");
  for (const [preset, surface, control] of [
    ["pill", "12px", "9999px"],
    ["sharp", "3px", "3px"],
    ["rounded", "8px", "8px"],
  ] as const) {
    await html.evaluate((el, value) => el.setAttribute("data-rush-corners", value), preset);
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
  await expect(page.locator("html")).toHaveAttribute("data-rush-corners", "rounded");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-rush-corners", "rounded");
  await expect(choices.getByRole("button", { name: "Rounded" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await choices.getByRole("button", { name: "Pill" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-rush-corners", "pill");
});

test("choice controls follow the radii, and only the radio's mark is round", async ({ page }) => {
  await page.goto(`${root}checkbox`);
  const checkbox = page.getByRole("checkbox", { name: "Email updates" });
  expect(await geometry(checkbox)).toEqual(all("3px"));
  await page.goto(`${root}switch`);
  const toggle = page.getByRole("switch", { name: "Automatic backups" });
  expect(await geometry(toggle)).toEqual(all("3px"));
  // The block keeps the track's corner, less the gap between them.
  expect(await geometry(toggle.locator('[data-slot="switch-thumb"]'))).toEqual(all("2px"));
  await page.goto(`${root}radio-group`);
  const radio = page.getByRole("radio", { name: "Weekly" });
  await expect(radio).toHaveCSS("rotate", "none");
  expect(await geometry(radio)).toEqual(all("3px"));
  const dot = radio.locator(".rush-radio-dot");
  expect(await geometry(dot)).toEqual(all("50%"));
  const box = await dot.boundingBox();
  expect(box?.width).toBe(box?.height);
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
    page.locator(".example").filter({ has: page.getByRole("button", { name: "Place order" }) });

  test("medium and large controls keep their full height", async ({ page }) => {
    await page.goto(`${root}button`);
    const height = async (name: string) =>
      (await page.locator("article").getByRole("button", { name }).first().boundingBox())?.height;
    expect([await height("Small"), await height("Medium"), await height("Large")]).toEqual([
      44, 44, 52,
    ]);
  });

  test("controls offer at least 44px targets", async ({ page }) => {
    await page.goto("/docs/v0");
    expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)).toBe(true);
    const demo = scene(page);
    for (const control of [
      demo.getByRole("button", { name: "Place order" }),
      demo.getByRole("button", { name: "Save for later" }),
      demo.getByRole("tab", { name: "Food" }),
      demo.getByRole("radio").first(),
      demo.getByRole("checkbox", { name: "Fruit salad" }),
      demo.getByRole("combobox", { name: "People" }),
      demo.getByRole("switch", { name: "Bring our own cups" }),
    ]) {
      const size = await target(control);
      expect(Math.min(size.width, size.height), await control.innerText()).toBeGreaterThanOrEqual(
        44,
      );
    }
    await page.goto(`${root}pagination`);
    const link = page
      .getByRole("navigation", { name: "Daily shifts" })
      .getByRole("link", { name: "Page 2" });
    const size = await target(link);
    expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(44);
  });

  test("small controls keep 44px targets in a toolbar and a compact table", async ({ page }) => {
    await page.goto(`${root}table`);
    const toolbar = page.getByRole("search", { name: "Menu items" });
    const row = page
      .getByRole("table", { name: "Menu items" })
      .getByRole("row", { name: /Porridge/ });
    for (const control of [
      toolbar.getByRole("searchbox"),
      toolbar.getByRole("combobox"),
      toolbar.getByRole("button", { name: "Today" }),
      toolbar.getByRole("button", { name: "Export" }),
      row.getByRole("checkbox"),
      row.getByRole("switch"),
      row.getByRole("button"),
    ]) {
      const size = await target(control);
      expect(Math.min(size.width, size.height), await control.innerText()).toBeGreaterThanOrEqual(
        44,
      );
    }
    // Text stays at 16px, so iOS does not zoom in when the field takes focus.
    await expect(toolbar.getByRole("searchbox")).toHaveCSS("font-size", "16px");
  });

  test("checkbox offers a 44px target", async ({ page }) => {
    await page.goto("/docs/v0");
    const size = await target(scene(page).getByRole("checkbox", { name: "Weekend paper" }));
    expect(Math.min(size.width, size.height)).toBeGreaterThanOrEqual(44);
  });
});

test("tiles inside a card step away from its fill, and sections replace its lines", async ({
  page,
}) => {
  await page.goto(`${root}card`);
  const cards = page.locator('[data-slot="card"]');
  await expect(cards.first()).toHaveCSS("border-top-width", "0px");
  const sectioned = cards.filter({ has: page.locator('[data-slot="card-section"]') }).first();
  await expect(sectioned).toHaveCSS("row-gap", "3px");
  const fills = async () =>
    paint(
      page,
      await page.evaluate(() => {
        const fill = (selector: string) =>
          getComputedStyle(document.querySelector(selector) as Element).backgroundColor;
        return [
          fill("body"),
          fill('[data-slot="card-section"]'),
          fill('[data-slot="card-section"] [data-rush-variant="secondary"]'),
          fill('[data-slot="card"] tbody td'),
        ];
      }),
    );
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme));
    const [ground, card, button, row] = (await fills()) as [Rgb, Rgb, Rgb, Rgb];
    expect(contrast(card, ground)).toBeGreaterThan(1.1);
    expect(contrast(button, card)).toBeGreaterThan(1.12);
    expect(contrast(row, card)).toBeGreaterThan(1.05);
  }
});

test("a notice and a badge nest their lead evenly, and the action keeps the same inset", async ({
  page,
}) => {
  /** The gaps from the lead to its tile's start, top and bottom edges. */
  const gaps = (lead: Locator) =>
    lead.evaluate((el) => {
      const own = el.getBoundingClientRect();
      const tile = (el.closest("[data-variant]") as Element).getBoundingClientRect();
      return [own.left - tile.left, own.top - tile.top, tile.bottom - own.bottom].map(
        (gap) => Math.round(gap * 2) / 2,
      );
    });
  await page.goto(`${root}notice`);
  const lead = page.locator('[data-slot="notice-lead"]');
  expect(await gaps(lead.first())).toEqual([4, 4, 4]);
  const notice = page.locator('[data-slot="notice"]').filter({ has: page.getByRole("button") });
  const inset = await notice.first().evaluate((el) => {
    const button = el.querySelector('[data-slot="button"]') as Element;
    return el.getBoundingClientRect().right - button.getBoundingClientRect().right;
  });
  expect(Math.round(inset)).toBe(4);
  await page.goto(`${root}badge`);
  expect(await gaps(page.locator('[data-slot="badge-lead"]').first())).toEqual([2, 2, 2]);
});

test("controls cast no outer shadow", async ({ page }) => {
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
      return [...document.querySelectorAll<HTMLElement>(".rush-control")]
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
});

test("a slider is a row of tiles, 3px either side of an ink handle", async ({ page }) => {
  await page.goto(`${root}slider`);
  const control = page.locator('[data-slot="slider-control"]').first();
  const layout = () =>
    control.evaluate((el) => {
      const part = (slot: string) => [...el.querySelectorAll(`[data-slot="${slot}"]`)];
      const [low, high] = part("slider-thumb").map((thumb) => thumb.getBoundingClientRect());
      const tile = (slot: string, pseudo: string) => {
        const box = part(slot)[0].getBoundingClientRect();
        const style = getComputedStyle(part(slot)[0], pseudo);
        return {
          left: box.left + Number.parseFloat(style.left),
          right: box.right - Number.parseFloat(style.right),
          height: style.height,
        };
      };
      const before = tile("slider-track", "::before");
      const fill = tile("slider-range", "::before");
      const after = tile("slider-track", "::after");
      return {
        handle: [low.width, low.height],
        bar: fill.height,
        gaps: [
          low.left - before.right,
          fill.left - low.right,
          high.left - fill.right,
          after.left - high.right,
        ].map((gap) => Math.round(gap * 10) / 10),
      };
    });
  await expect.poll(layout).toEqual({ handle: [24, 24], bar: "10px", gaps: [3, 3, 3, 3] });
  await page.getByRole("slider", { name: "Shortest shift" }).press("ArrowRight");
  await expect.poll(async () => (await layout()).gaps).toEqual([3, 3, 3, 3]);
  const block = await control
    .locator('[data-slot="slider-thumb"]')
    .first()
    .evaluate((el) => getComputedStyle(el, "::after").backgroundColor);
  expect(block).toBe(await token(page, "ink"));
  await page.evaluate(() => {
    document.documentElement.dataset.rushDensity = "compact";
  });
  await expect.poll(layout).toEqual({ handle: [20, 20], bar: "8px", gaps: [3, 3, 3, 3] });
});

test("docs chrome stays isolated from the library's state styles", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/docs/v0/theming");
  const segments = page.locator(".controls .segments button, .controls .shades button");
  await expect(segments).toHaveCount(14);
  await expect(page.locator('.controls [aria-pressed="true"]')).toHaveCount(5);
  for (const segment of await segments.all())
    expect(await segment.evaluate((el) => getComputedStyle(el, "::after").content)).toBe("none");
  // Preview and Code are grey with an ink edge, so the example keeps the lead to itself.
  const preview = page.locator(".studio .toolbar").getByRole("button", { name: "Preview" });
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  const mark = preview.locator(".rush-tile-mark");
  await expect(mark).toHaveCSS("box-shadow", `${await token(page, "ink")} 0px -3px 0px 0px inset`);
  await expect(mark).not.toHaveCSS("background-color", await token(page, "lead"));
  await expect(preview).toHaveCSS("color", await token(page, "ink"));
  const slots = await page.evaluate(
    () =>
      document.querySelectorAll(
        ":is(header, .drawer, .find, .colours, .toolbar) :is([data-slot]), :is(.colours, .toolbar)[data-slot]",
      ).length,
  );
  expect(slots).toBe(0);
});

// The named themes, then pairs of the reader's own: a light, a mid and a dark lead.
const themes: { theme: string; ink?: string; lead?: string }[] = [
  ..."pine-deep pine pine-bright ice-pale ice ice-clear".split(" ").map((theme) => ({ theme })),
  { theme: "own", ink: "#1c1c1f", lead: "#ff7a1a" },
  { theme: "own", ink: "#1d1a33", lead: "#ffe14d" },
  { theme: "own", ink: "#1a1a1a", lead: "#7a7a7a" },
  { theme: "own", ink: "#101820", lead: "#1f2a8f" },
  { theme: "own", ink: "#101820", lead: "#1f8a3b" },
  { theme: "own", ink: "#101820", lead: "#e0218a" },
  { theme: "own", ink: "#101820", lead: "#ff0000" },
];

test("every theme keeps its text, leads and marks readable in both modes", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  // Text on what it sits on, with the least contrast it needs.
  const pairs = [
    ["ink", "background", 7],
    ["ink", "muted", 7],
    ["ink", "hover", 7],
    ["secondary", "background", 4.5],
    ["secondary", "muted", 4.5],
    ["foreground", "primary", 4.5],
    ["foreground", "primary-hover", 4.5],
    ["ink", "lead-soft", 7],
    ["on-lead", "lead", 4.5],
    ["signal", "background", 4.5],
    ["signal", "popover", 4.5],
    ["signal", "muted", 4.5],
    ["destructive", "background", 4.5],
    ["destructive", "muted", 4.5],
    ["on-destructive", "destructive", 4.5],
    ["on-success", "success", 4.5],
    // An avatar's badge, on the avatar and the page.
    ["success", "muted", 3],
    ["success", "background", 3],
    ["on-warning", "warning-fill", 4.5],
    ["ink", "card", 7],
    ["secondary", "card", 4.5],
    ["signal", "card", 4.5],
    ["destructive", "card", 4.5],
    // Tiles inside a card step up from its fill.
    ["ink", "card muted", 7],
    ["ink", "card hover", 7],
    ["secondary", "card muted", 4.5],
    ["signal", "card muted", 4.5],
    ["destructive", "card muted", 4.5],
    ["input", "card muted", 3],
    // The edge of a field and the outline of an empty checkbox.
    ["input", "background", 3],
    ["input", "muted", 3],
  ] as const;
  const names = [...new Set([...pairs.map((pair) => pair[0]), ...pairs.map((pair) => pair[1])])];
  const failures: string[] = [];
  const leads = new Set<string>();
  for (const { theme, ink, lead } of themes) {
    for (const mode of ["light", "dark"]) {
      const values = await page.evaluate(
        ({ theme, mode, ink, lead, names }) => {
          const root = document.createElement("div");
          const probe = document.createElement("i");
          root.className = mode;
          root.dataset.rushTheme = theme;
          if (ink) root.style.setProperty("--rush-theme-ink", ink);
          if (lead) root.style.setProperty("--rush-theme-lead", lead);
          // The dark class sits on the element that carries the theme or on one around it.
          document.body.append(root);
          const card = document.createElement("div");
          card.className = "rush-card";
          root.append(card);
          const out = names.map((name) => {
            (name.startsWith("card ") ? card : root).append(probe);
            probe.style.color = `var(--rush-${name.replace("card ", "")})`;
            return getComputedStyle(probe).color;
          });
          root.remove();
          return out;
        },
        { theme, mode, ink, lead, names },
      );
      const painted = await paint(page, values);
      const colour = (name: string) =>
        painted[names.indexOf(name as (typeof names)[number])] as Rgb;
      leads.add(`${mode} ${colour("lead")}`);
      for (const [text, ground, least] of pairs) {
        const ratio = contrast(colour(text), colour(ground));
        if (ratio < least)
          failures.push(`${lead ?? theme} ${mode}: ${text} on ${ground} is ${ratio.toFixed(2)}`);
      }
    }
  }
  expect(failures).toEqual([]);
  // Each theme resolved to its own lead, so the probe really switched.
  expect(leads.size).toBe(themes.length * 2);
});

test("menu rows stay readable in every theme", async ({ page }) => {
  await page.goto("/docs/v0/theming");
  const failures: string[] = [];
  for (const { theme, ink, lead } of themes) {
    for (const mode of ["light", "dark"]) {
      const values = await page.evaluate(
        ({ theme, mode, ink, lead }) => {
          const root = document.createElement("div");
          root.className = mode;
          root.dataset.rushTheme = theme;
          if (ink) root.style.setProperty("--rush-theme-ink", ink);
          if (lead) root.style.setProperty("--rush-theme-lead", lead);
          const row = (attributes: string) =>
            `<div class="rush-option" ${attributes}><span class="rush-option-body">Row <i class="rush-shortcut">E</i></span><span class="rush-option-lead"><b class="rush-radio-dot"></b></span></div>`;
          root.innerHTML = `<div class="rush-menu" style="color: var(--rush-ink)">${[
            "",
            "data-highlighted",
            'data-variant="destructive"',
            'data-variant="destructive" data-highlighted',
          ]
            .map(row)
            .join("")}</div>`;
          document.body.append(root);
          const pick = (element: Element | null) => getComputedStyle(element as Element);
          const out = [...root.querySelectorAll(".rush-option")].flatMap((item) => {
            const body = pick(item.querySelector(".rush-option-body"));
            const dot = pick(item.querySelector(".rush-radio-dot")).boxShadow;
            return [
              body.color,
              pick(item.querySelector(".rush-shortcut")).color,
              body.backgroundColor,
              dot.slice(0, dot.lastIndexOf(")") + 1),
              pick(item.querySelector(".rush-option-lead")).backgroundColor,
            ];
          });
          root.remove();
          return out;
        },
        { theme, mode, ink, lead },
      );
      const painted = (await paint(page, values)) as Rgb[];
      const check = (name: string, over: number, under: number, least: number) => {
        const ratio = contrast(painted[over] as Rgb, painted[under] as Rgb);
        if (ratio < least)
          failures.push(`${lead ?? theme} ${mode}: ${name} is ${ratio.toFixed(2)}`);
      };
      for (const [index, name] of ["row", "highlight", "danger", "danger highlight"].entries()) {
        check(`${name} text`, index * 5, index * 5 + 2, 4.5);
        check(`${name} shortcut`, index * 5 + 1, index * 5 + 2, 4.5);
        check(`${name} off mark`, index * 5 + 3, index * 5 + 4, 3);
      }
    }
  }
  expect(failures).toEqual([]);
});

test("a floating panel stands out from the page without an outline", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/docs/v0/components/popover");
  await page.locator('[data-slot="popover-trigger"]').first().click();
  const panel = page.locator('[data-slot="popover-content"]');
  await expect(panel).toBeVisible();
  const steps = await panel.evaluate((el) => {
    const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const lightness = (host: Element, token: string) => {
      const probe = host.appendChild(document.createElement("i"));
      probe.style.color = `var(${token})`;
      if (!canvas) return 0;
      canvas.fillStyle = getComputedStyle(probe).color;
      canvas.fillRect(0, 0, 1, 1);
      probe.remove();
      return canvas.getImageData(0, 0, 1, 1).data[1] ?? 0;
    };
    return [
      lightness(document.body, "--rush-background"),
      lightness(document.body, "--rush-card"),
      lightness(el, "--rush-popover"),
      lightness(el, "--rush-muted"),
      lightness(el, "--rush-hover"),
    ];
  });
  // Page, card, panel, a tile in the panel and that tile hovered, each lighter than the last.
  expect(steps).toEqual([...new Set(steps)].sort((a, b) => a - b));
  await page.emulateMedia({ colorScheme: "light" });
  // The tight shadow marks the edge where the panel and the page are both white.
  await expect(panel).toHaveCSS("box-shadow", /0px 0px 5px/);
});

test("a spinner keeps its distance from a button's label", async ({ page }) => {
  await page.goto("/docs/v0/components/spinner");
  await page.getByRole("button", { name: "Book a table" }).click();
  const label = page.getByRole("button", { name: "Booking…" });
  const gap = await label.evaluate((el) => {
    const text = document.createRange();
    text.selectNodeContents(el.lastChild as Node);
    return (
      text.getBoundingClientRect().left -
      (el.querySelector("svg") as SVGElement).getBoundingClientRect().right
    );
  });
  expect(gap).toBeCloseTo(8, 0);
});

test("a main button is solid lead, and turns pale around an icon", async ({ page }) => {
  await page.goto(`${root}button`);
  const main = page.getByRole("button", { name: "Primary", exact: true });
  const booking = page.getByRole("button", { name: "Confirm booking" });
  const label = booking.locator('[data-slot="button-label"]');
  const lead = booking.locator('[data-slot="button-lead"]');
  for (const mode of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: mode });
    await page.mouse.move(0, 0);
    await expect(main).toHaveCSS("background-color", await token(page, "lead"));
    await expect(main).toHaveCSS("color", await token(page, "on-lead"));
    await expect(label).toHaveCSS("background-color", await token(page, "lead-soft"));
    await expect(label).toHaveCSS("color", await token(page, "ink"));
    await expect(lead).toHaveCSS("background-color", await token(page, "lead"));
    await main.hover();
    await expect(main).toHaveCSS("background-color", await token(page, "primary-hover"));
  }
});
