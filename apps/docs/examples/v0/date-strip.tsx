import { DateStrip } from "@durnir/runic";

// Events keyed by ISO date. A cancelled one stays, struck through.
const events: Record<string, { name: string; cancelled?: boolean }[]> = {
  "2027-01-04": [{ name: "Hyjal" }],
  "2027-01-05": [{ name: "Scholo" }, { name: "Barrow" }],
  "2027-01-06": [{ name: "Onyxia" }],
  "2027-01-07": [{ name: "Strat" }],
  "2027-01-09": [{ name: "Barrow", cancelled: true }],
  "2027-01-10": [{ name: "Hyjal" }],
  "2027-01-12": [{ name: "Barrow" }],
  "2027-01-13": [{ name: "Onyxia" }],
  "2027-01-14": [{ name: "Blackmaw" }],
  "2027-01-16": [{ name: "Hyjal" }],
};

const total = Object.values(events).flat();
const cancelled = total.filter((event) => event.cancelled).length;

export default function Example() {
  return (
    <DateStrip
      className="w-full"
      start="2027-01-04"
      today="2027-01-04"
      locale="en-GB"
      timeZone="Europe/Oslo"
      caption="Days follow the guild's time zone (Europe/Oslo)."
      captionEnd={`${total.length} in the next two weeks, ${cancelled} cancelled.`}
      hrefFor={(day) => (events[day.iso] ? `#day-${day.iso}` : undefined)}
      renderDay={(day) => {
        const list = events[day.iso];
        if (!list) return null;
        const live = list.filter((event) => !event.cancelled).length;
        return (
          <>
            {/* Names where there is room… */}
            {list.map((event) => (
              <span key={event.name} className="truncate @max-[40rem]/runic-date-strip:hidden">
                {event.cancelled ? (
                  <s className="text-runic-secondary">
                    {event.name}
                    <span className="sr-only"> (cancelled)</span>
                  </s>
                ) : (
                  event.name
                )}
              </span>
            ))}
            {/* …and a count on a narrow strip. */}
            <span className="text-runic-secondary @min-[40rem]/runic-date-strip:hidden">
              {live ? (
                `${live} ${live === 1 ? "raid" : "raids"}`
              ) : (
                <s>
                  {list.length} {list.length === 1 ? "raid" : "raids"}
                  <span className="sr-only"> (cancelled)</span>
                </s>
              )}
            </span>
          </>
        );
      }}
    />
  );
}
