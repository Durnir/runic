import { Badge, DateStrip, DayGroup, DayLedger, SegmentedMeter } from "@durnir/rushui";

// Data colours, with a lighter shade on dark surfaces. Each one has a name beside it.
const stations = [
  { label: "at the bar", color: "light-dark(#026e85, #3fc7eb)" },
  { label: "in the kitchen", color: "light-dark(#845c2f, #c69b6d)" },
  { label: "on tables", color: "light-dark(#5a57b8, #8788ee)" },
];

type Day = {
  date: string;
  hours: string;
  places: number;
  /** People at the bar, in the kitchen and on tables. */
  people: [number, number, number];
  /** The shifts that nobody has taken. */
  open?: string;
};
const week: Day[] = [
  { date: "2027-01-04", hours: "07:00 to 17:00", places: 6, people: [2, 2, 2] },
  { date: "2027-01-05", hours: "07:00 to 17:00", places: 6, people: [2, 2, 2] },
  {
    date: "2027-01-06",
    hours: "07:00 to 17:00",
    places: 6,
    people: [1, 2, 2],
    open: "Bar from 10:30",
  },
  { date: "2027-01-07", hours: "07:00 to 17:00", places: 6, people: [2, 2, 2] },
  {
    date: "2027-01-08",
    hours: "07:00 to 21:00",
    places: 7,
    people: [2, 1, 2],
    open: "Kitchen from 14:00, tables from 16:15",
  },
  { date: "2027-01-09", hours: "08:00 to 21:00", places: 7, people: [2, 2, 3] },
];
const today = "2027-01-04";
const openPlaces = (day: Day) => day.places - day.people.reduce((sum, number) => sum + number, 0);
const total = week.reduce((sum, day) => sum + openPlaces(day), 0);

export default function Example() {
  return (
    <div className="grid w-full gap-6">
      <DateStrip
        start="2027-01-04"
        days={7}
        today={today}
        locale="en-GB"
        caption="Halfmoon Café is closed on Sunday."
        captionEnd={`${total} shifts are open this week.`}
        hrefFor={({ iso }) => (week.some((day) => day.date === iso) ? `#shifts-${iso}` : undefined)}
        renderDay={({ iso }) => {
          const day = week.find((entry) => entry.date === iso);
          if (!day) return null;
          const open = openPlaces(day);
          return open ? <strong className="font-semibold">{open} open</strong> : "Full";
        }}
      />
      <DayLedger>
        {week.map((day) => {
          const open = openPlaces(day);
          return (
            <DayGroup
              key={day.date}
              id={`shifts-${day.date}`}
              date={day.date}
              today={today}
              locale="en-GB"
            >
              <div className="grid gap-x-6 gap-y-2 @min-[40rem]/rush-day-ledger:grid-cols-2 @min-[40rem]/rush-day-ledger:items-center">
                <div className="grid justify-items-start gap-1">
                  <span className="font-semibold tabular-nums">{day.hours}</span>
                  {open > 0 ? (
                    <Badge variant="warning">
                      {open === 1 ? "1 shift" : `${open} shifts`} open
                    </Badge>
                  ) : (
                    <Badge variant="success">Full</Badge>
                  )}
                </div>
                <div className="grid min-w-0 gap-1">
                  <SegmentedMeter
                    total={day.places}
                    showCount
                    segments={stations.map((station, index) => ({
                      ...station,
                      value: day.people[index],
                    }))}
                  />
                  <span className="text-sm text-rush-secondary">
                    {day.open ?? "Every shift has someone."}
                  </span>
                </div>
              </div>
            </DayGroup>
          );
        })}
      </DayLedger>
    </div>
  );
}
