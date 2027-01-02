import { expect, type Page, test } from "@playwright/test";

const example = (page: Page, name: string) =>
  page.locator(".example").filter({ has: page.getByRole("heading", { name, exact: true }) });

test("pattern pages share a tab and a sidebar", async ({ page }) => {
  await page.goto("/docs/v0/patterns/forms");
  const sidebar = page.getByRole("navigation", { name: "Patterns" });
  await expect(sidebar.locator(".links a")).toHaveText([
    "Forms",
    "Lists and tables",
    "Weekly schedule",
  ]);
  await expect(page.locator("header .bar nav a[aria-current]")).toHaveText("Patterns");
  // A pair's stages share a height, so the captions line up.
  for (const pair of await page.locator(".pair").all()) {
    const heights = await pair
      .locator(".pair-stage")
      .evaluateAll((stages) => stages.map((stage) => stage.getBoundingClientRect().height));
    expect(Math.abs(heights[0] - heights[1])).toBeLessThan(1);
  }
});

test("links between patterns and to sections lead somewhere", async ({ page }) => {
  for (const slug of ["forms", "lists-and-tables", "weekly-schedule"]) {
    await page.goto(`/docs/v0/patterns/${slug}`);
    const links = await page
      .locator('article a[href^="/docs"], article a[href^="#"]')
      .evaluateAll((all) => [...new Set((all as HTMLAnchorElement[]).map((link) => link.href))]);
    for (const link of links) {
      const html = await (await page.request.get(link)).text();
      const { hash } = new URL(link);
      if (hash) expect(html, link).toContain(`id="${hash.slice(1)}"`);
      expect(html, link).not.toContain("404: ");
    }
  }
});

test("the booking form waits to check, then leads to each problem", async ({ page }) => {
  await page.goto("/docs/v0/patterns/forms");
  const form = page.getByRole("form", { name: "Book a table" });
  const name = form.getByRole("textbox", { name: "Name" });
  const phone = form.getByRole("textbox", { name: "Phone" });
  const time = form.getByRole("combobox", { name: "Time" });
  const submit = form.getByRole("button", { name: "Book table" });

  // Leaving a field empty the first time marks nothing.
  await name.focus();
  await page.keyboard.press("Tab");
  await expect(form.locator('[data-slot="field-error"]')).toHaveCount(0);

  await submit.press("Enter");
  await expect(form.locator('[data-slot="field-error"]')).toHaveCount(3);
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription(/Enter the name for the booking\./);
  await name.fill("Nina Price");
  await expect(form.locator('[data-slot="field-error"]')).toHaveCount(2);
  await name.press("Enter");
  await expect(phone).toBeFocused();
  await phone.fill("020 7946 0000");
  await phone.press("Enter");
  await expect(time).toBeFocused();

  // The server turns 12:00 down, and the answers stay.
  await time.press("Enter");
  await page.getByRole("option", { name: "12:00" }).click();
  await submit.click();
  await expect(form.getByRole("button", { name: "Booking…" })).toBeFocused();
  await expect(form.getByText("12:00 has just been booked. Choose another time.")).toBeVisible();
  await expect(time).toBeFocused();
  await expect(name).toHaveValue("Nina Price");
  await time.press("Enter");
  await page.getByRole("option", { name: "13:30" }).click();
  await expect(form.locator('[data-slot="field-error"]')).toHaveCount(0);
  await submit.click();
  const done = page.getByRole("heading", { name: "Table booked for 13:30" });
  await expect(done).toBeFocused();

  await page.getByRole("button", { name: "Change booking" }).click();
  await expect(name).toHaveValue("Nina Price");
});

test("a failed save says so, keeps the values and can be repeated", async ({ page }) => {
  await page.goto("/docs/v0/patterns/forms");
  const form = page.getByRole("form", { name: "Friday’s opening hours" });
  await form.getByLabel("Closes").fill("20:00");
  const save = form.getByRole("button", { name: "Save hours" });
  await save.press("Enter");
  await expect(form.getByRole("alert")).toContainText("Friday’s hours aren’t saved");
  await expect(form.getByLabel("Closes")).toHaveValue("20:00");
  await expect(save).toBeFocused();
  await save.press("Enter");
  await expect(form.getByRole("alert")).toHaveCount(0);
  await expect(page.locator('[data-slot="toast"]')).toContainText("Friday’s hours saved");
});

test("answering requests changes only the rows shown, and can be undone", async ({ page }) => {
  await page.goto("/docs/v0/patterns/lists-and-tables");
  const scene = page.locator(".example").first();
  const rows = scene.locator("tbody tr");
  const status = scene.getByRole("status");
  await expect(status).toHaveText("5 requests waiting");
  await scene.getByRole("checkbox", { name: "Choose every request shown" }).click();
  await expect(status).toHaveText("5 of 5 requests chosen");

  await scene.getByRole("searchbox", { name: "Find a person" }).fill("theo");
  await expect(status).toHaveText("1 of 1 request chosen");
  const approve = scene.getByRole("button", { name: /^Approve/ });
  await expect(approve).toHaveText("Approve 1");
  await approve.press("Enter");
  // Theo was the only match, so the filter is what empties the list.
  await expect(scene.getByText("No requests match")).toBeVisible();
  await expect(approve).toBeFocused();
  await scene.getByRole("button", { name: "Clear filters" }).click();
  await expect(rows).toHaveCount(4);

  const toast = page.locator('[data-slot="toast"]');
  await expect(toast).toContainText("1 request approved");
  await toast.getByRole("button", { name: "Undo" }).click();
  await expect(rows).toHaveCount(5);
  await expect(toast).toHaveCount(0);

  await scene.getByRole("checkbox", { name: "Choose every request shown" }).click();
  await scene.getByRole("button", { name: "Decline 5" }).click();
  await expect(scene.getByText("Every request has an answer")).toBeVisible();
});

test("the requests fold into two lines on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto("/docs/v0/patterns/lists-and-tables");
  const scene = page.locator(".example").first();
  await expect(scene.getByRole("columnheader", { name: "Dates" })).toBeHidden();
  await expect(scene.getByText("Bar, 14 to 16 January")).toBeVisible();
  const box = scene.locator('[data-slot="table-container"]');
  expect(await box.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  for (const slug of ["forms", "lists-and-tables", "weekly-schedule"]) {
    await page.goto(`/docs/v0/patterns/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  }
});

test("a list shows each state, and trying again brings it back", async ({ page }) => {
  await page.goto("/docs/v0/patterns/lists-and-tables");
  const scene = example(page, "Open orders");
  const title = scene.getByRole("heading", { name: "Open orders" });
  // Measured from the example's own top, since pressing a button can scroll the page.
  const top = async () =>
    ((await title.boundingBox())?.y ?? 0) - ((await scene.boundingBox())?.y ?? 0);
  const before = await top();
  await scene.getByRole("button", { name: "Loading", exact: true }).click();
  await expect(scene.getByRole("table")).toHaveAttribute("aria-busy", "true");
  await expect(scene.locator('[data-slot="skeleton"]')).toHaveCount(9);
  await scene.getByRole("button", { name: "Empty" }).click();
  await expect(scene.locator('[data-variant="empty"]')).toContainText("No open orders");
  await scene.getByRole("button", { name: "Failed" }).click();
  await expect(scene.getByRole("alert")).toContainText("Open orders didn’t load");
  expect(await top()).toBeCloseTo(before, 0);
  await scene.getByRole("button", { name: "Try again" }).press("Enter");
  await expect(title).toBeFocused();
  await expect(scene.getByText("Pot of Earl Grey")).toBeVisible();
});

test("the week links to its days, and its counts agree", async ({ page }) => {
  await page.goto("/docs/v0/patterns/weekly-schedule");
  const scene = page.locator(".example").first();
  const friday = scene.getByRole("link", { name: /Friday 8 January.*2 open/ });
  await friday.press("Enter");
  await expect(page).toHaveURL(/#shifts-2027-01-08$/);
  const day = page.locator("#shifts-2027-01-08");
  await expect(day).toBeInViewport();
  await expect(day).toContainText("2 shifts open");
  await expect(scene.getByText("3 shifts are open this week.")).toBeVisible();
  await expect(scene.getByRole("link")).toHaveCount(6);
});

test("an open shift is assigned by keyboard, keeps focus and can be undone", async ({ page }) => {
  await page.goto("/docs/v0/patterns/weekly-schedule");
  const scene = example(page, "Friday 8 January");
  // An open shift's time stays on one line, however narrow its column.
  for (const width of [1280, 1100, 800, 360]) {
    await page.setViewportSize({ width, height: 800 });
    for (const slot of await scene.locator('[data-slot="open-slot"]').all()) {
      expect(await slot.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      expect((await slot.locator("> span").boundingBox())?.height).toBeLessThan(40);
    }
  }
  await scene.getByRole("button", { name: "Assign kitchen, 14:00 to 20:30" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: "Ruben Castro" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(scene.getByText("Ruben Castro")).toBeVisible();
  const summary = scene.getByText("1 shift is open.");
  await expect(summary).toBeFocused();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(summary).toBeFocused();

  // Ruben is busy now, so only Sam is offered.
  await scene.getByRole("button", { name: /^Assign tables/ }).click();
  await expect(page.getByRole("menuitem")).toHaveText(["Sam Whitlock"]);
  await page.keyboard.press("Escape");
  const toast = page.locator('[data-slot="toast"]');
  await expect(toast).toContainText("Ruben Castro takes kitchen, 14:00 to 20:30");
  await toast.getByRole("button", { name: "Undo" }).click();
  await expect(scene.getByText("2 shifts are open.")).toBeVisible();
});
