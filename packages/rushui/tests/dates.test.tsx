import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DateStrip, DayGroup, DayLedger, getDateStripDays } from "../src/index.js";

afterEach(cleanup);

describe("date strip days", () => {
  it("crosses a month and a year boundary without skipping a day", () => {
    const days = getDateStripDays({ start: "2026-12-28", days: 14, today: "2026-12-28" });
    expect(days.map((day) => day.iso)).toEqual([
      "2026-12-28",
      "2026-12-29",
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
      "2027-01-03",
      "2027-01-04",
      "2027-01-05",
      "2027-01-06",
      "2027-01-07",
      "2027-01-08",
      "2027-01-09",
      "2027-01-10",
    ]);
    expect(days[0].weekday).toBe(1);
    expect(days[4]).toMatchObject({ year: 2027, month: 1, day: 1, weekday: 5, index: 4 });
    expect(days.filter((day) => day.isToday).map((day) => day.iso)).toEqual(["2026-12-28"]);
  });

  it("includes a leap day", () => {
    const days = getDateStripDays({ start: "2028-02-27", days: 4, today: null });
    expect(days.map((day) => day.iso)).toEqual([
      "2028-02-27",
      "2028-02-28",
      "2028-02-29",
      "2028-03-01",
    ]);
    expect(days.some((day) => day.isToday)).toBe(false);
  });

  it("reads an instant in the given time zone", () => {
    // 03:00 UTC on 28 December is still the 27th in New York.
    const instant = new Date("2026-12-28T03:00:00Z");
    const york = getDateStripDays({ start: instant, days: 1, timeZone: "America/New_York" });
    const tokyo = getDateStripDays({ start: instant, days: 1, timeZone: "Asia/Tokyo" });
    expect(york[0].iso).toBe("2026-12-27");
    expect(tokyo[0].iso).toBe("2026-12-28");
    // Kiritimati (UTC+14) and Pago Pago (UTC−11) are a day apart.
    const noon = new Date("2026-12-31T12:00:00Z");
    expect(getDateStripDays({ start: noon, days: 1, timeZone: "Pacific/Kiritimati" })[0].iso).toBe(
      "2027-01-01",
    );
    expect(getDateStripDays({ start: noon, days: 1, timeZone: "Pacific/Pago_Pago" })[0].iso).toBe(
      "2026-12-31",
    );
  });

  it("marks today in the given time zone", () => {
    const now = new Date("2027-01-01T02:00:00Z");
    const york = getDateStripDays({
      start: "2026-12-30",
      days: 4,
      today: now,
      timeZone: "America/New_York",
    });
    const berlin = getDateStripDays({
      start: "2026-12-30",
      days: 4,
      today: now,
      timeZone: "Europe/Berlin",
    });
    expect(york.find((day) => day.isToday)?.iso).toBe("2026-12-31");
    expect(berlin.find((day) => day.isToday)?.iso).toBe("2027-01-01");
  });

  it("keeps one day per date across a daylight-saving change", () => {
    const start = new Date("2026-03-07T23:30:00-05:00");
    const days = getDateStripDays({ start, days: 3, timeZone: "America/New_York" });
    expect(days.map((day) => day.iso)).toEqual(["2026-03-07", "2026-03-08", "2026-03-09"]);
    const autumn = getDateStripDays({ start: "2026-10-24", days: 3, timeZone: "Europe/London" });
    expect(autumn.map((day) => day.iso)).toEqual(["2026-10-24", "2026-10-25", "2026-10-26"]);
  });
});

describe("DateStrip", () => {
  it("marks today, links days and keeps empty days quiet", () => {
    const view = render(
      <DateStrip
        start="2026-12-30"
        days={4}
        today="2026-12-31"
        locale="en-GB"
        renderDay={(day) => (day.day === 1 ? null : `${day.day} events`)}
        hrefFor={(day) => `#day-${day.iso}`}
      />,
    );
    const list = view.getByRole("list", { name: "30 Dec – 2 Jan" });
    expect(list.querySelectorAll("li")).toHaveLength(4);
    const today = view.getByRole("link", { name: /Thursday 31 December, Today/ });
    expect(today.getAttribute("aria-current")).toBe("date");
    expect(today.getAttribute("href")).toBe("#day-2026-12-31");
    expect(today.textContent).toContain("31 events");
    expect(view.container.querySelectorAll('[aria-current="date"]')).toHaveLength(1);
    const empty = view.getByRole("link", { name: "Friday 1 January" });
    expect(empty.hasAttribute("data-empty")).toBe(true);
    // The month is shown on the first day and on the first of a month.
    expect(view.getAllByText("Dec")).toHaveLength(1);
    expect(view.getAllByText("Jan")).toHaveLength(1);
  });

  it("names weekdays and months in the given locale", () => {
    const view = render(
      <DateStrip start="2027-01-04" days={2} today={null} locale="de-DE" perRow={7} />,
    );
    expect(view.getByText(/^Mo\.?$/)).toBeTruthy();
    expect(view.getByText("Montag, 4. Januar")).toBeTruthy();
    const root = view.container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--rush-strip-wide")).toBe("7");
    expect(root.style.getPropertyValue("--rush-strip-narrow")).toBe("7");
  });

  it("defaults to every day on one row, up to 14, and 7 on narrow containers", () => {
    const view = render(<DateStrip start="2026-12-28" days={21} today={null} />);
    const root = view.container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--rush-strip-wide")).toBe("14");
    expect(root.style.getPropertyValue("--rush-strip-narrow")).toBe("7");
  });
});

describe("DateStrip caption", () => {
  it("sets a caption and its end under the strip and describes the days", () => {
    const view = render(
      <DateStrip
        start="2027-01-04"
        days={7}
        today={null}
        locale="en-GB"
        caption="Days follow the server's timezone (Europe/Oslo)."
        captionEnd="10 in the next two weeks, 1 cancelled."
      />,
    );
    const caption = view.container.querySelector('[data-slot="date-strip-caption"]') as HTMLElement;
    expect(caption.classList.contains("rush-date-strip-caption")).toBe(true);
    expect(caption.previousElementSibling?.tagName).toBe("OL");
    expect(caption.querySelector('[data-slot="date-strip-caption-start"]')?.textContent).toBe(
      "Days follow the server's timezone (Europe/Oslo).",
    );
    expect(caption.querySelector('[data-slot="date-strip-caption-end"]')?.textContent).toBe(
      "10 in the next two weeks, 1 cancelled.",
    );
    const list = view.getByRole("list", { name: "4 Jan – 10 Jan" });
    expect(list.getAttribute("aria-describedby")).toBe(caption.id);
  });

  it("pushes a lone end note to the end, and draws no caption by default", () => {
    const lone = render(
      <DateStrip start="2027-01-04" days={7} today={null} captionEnd="3 raids" />,
    );
    const end = lone.container.querySelector('[data-slot="date-strip-caption-end"]');
    expect(end?.classList.contains("ms-auto")).toBe(true);
    lone.unmount();
    const plain = render(<DateStrip start="2027-01-04" days={7} today={null} />);
    expect(plain.container.querySelector('[data-slot="date-strip-caption"]')).toBeNull();
    expect(plain.getByRole("list").hasAttribute("aria-describedby")).toBe(false);
  });
});

describe("DayLedger", () => {
  it("sets each date on a heading and marks today", () => {
    const view = render(
      <DayLedger>
        <DayGroup date="2026-12-28" today="2026-12-28" locale="en-GB" id="day-2026-12-28">
          <p>Barista training</p>
        </DayGroup>
        <DayGroup
          date={new Date("2026-12-29T03:00:00Z")}
          timeZone="America/Los_Angeles"
          today="2026-12-28"
          locale="fr-FR"
        >
          <p>Early shift</p>
          <p>Market</p>
        </DayGroup>
      </DayLedger>,
    );
    const [first, second] = view.getAllByRole("heading", { level: 3 });
    expect(first.textContent).toBe("28 Monday December, Today");
    expect(first.getAttribute("aria-current")).toBe("date");
    expect(first.querySelector("time")?.getAttribute("datetime")).toBe("2026-12-28");
    // 03:00 UTC on the 29th is still the 28th in Los Angeles.
    expect(second.textContent).toBe("28 lundi décembre, Today");
    expect(view.getByText("Market").parentElement?.dataset.slot).toBe("day-group-rows");
  });
});
