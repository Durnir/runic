import { DateStrip } from "@durnir/rushui";

const counts: Record<string, number> = {
  "2027-01-04": 1,
  "2027-01-05": 2,
  "2027-01-06": 1,
  "2027-01-07": 1,
  "2027-01-10": 1,
  "2027-01-12": 1,
  "2027-01-13": 1,
  "2027-01-14": 1,
  "2027-01-16": 1,
};

/** In a phone-width column the strip shows two rows of seven, with counts instead of names. */
export default function Example() {
  return (
    <div className="w-full max-w-[22rem]">
      <DateStrip
        start="2027-01-04"
        today="2027-01-04"
        locale="en-GB"
        timeZone="Europe/Oslo"
        hrefFor={(day) => (counts[day.iso] ? `#day-${day.iso}` : undefined)}
        renderDay={(day) =>
          counts[day.iso] ? (
            <span className="text-rush-secondary">
              {counts[day.iso]} {counts[day.iso] === 1 ? "raid" : "raids"}
            </span>
          ) : null
        }
      />
    </div>
  );
}
