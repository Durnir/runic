import { Badge, DayGroup, DayLedger, SegmentedMeter } from "@durnir/runic";
import { IconLock } from "@tabler/icons-react";

const tank = "light-dark(#845c2f, #c69b6d)";
const healer = "light-dark(#a14170, #f48cba)";
const damage = "light-dark(#026e85, #3fc7eb)";

type Entry = {
  title: string;
  detail: string;
  time: string;
  host: string;
  note: string;
  total: number;
  filled: [number, number, number];
  locked?: boolean;
};
const days: { date: string; entries: Entry[] }[] = [
  {
    date: "2027-01-04",
    entries: [
      {
        title: "Monday Hyjal pug",
        detail: "Hyjal Summit, soft reserve",
        time: "21:00–00:00",
        host: "Tamsin Reedfall",
        note: "2 on the bench, 6 waiting",
        total: 20,
        filled: [2, 3, 5],
      },
    ],
  },
  {
    date: "2027-01-05",
    entries: [
      {
        title: "Scholomance for Dawnbringer bits",
        detail: "Scholomance, main spec over off spec",
        time: "18:00–19:30",
        host: "Sorrel Kade",
        note: "2 waiting",
        total: 5,
        filled: [1, 1, 2],
      },
      {
        title: "Barrow Deeps: Tuesday clear",
        detail: "The Barrow Deeps, loot council",
        time: "19:30–22:00",
        host: "Hollis Brack",
        note: "3 waiting",
        total: 10,
        filled: [2, 3, 5],
        locked: true,
      },
    ],
  },
];

export default function Example() {
  return (
    <DayLedger className="w-full">
      {days.map(({ date, entries }) => (
        <DayGroup key={date} id={`day-${date}`} date={date} today="2027-01-04" locale="en-GB">
          {entries.map((entry) => (
            <div
              key={entry.title}
              className="grid gap-x-6 gap-y-1.5 py-3.5 @min-[44rem]/runic-day-ledger:grid-cols-[minmax(0,1.4fr)_6.5rem_minmax(10rem,1fr)] @min-[44rem]/runic-day-ledger:items-center"
            >
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="flex flex-wrap items-center gap-2">
                  <a
                    href={`#${entry.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="font-semibold text-runic-signal"
                  >
                    {entry.title}
                  </a>
                  {entry.locked && (
                    <Badge variant="secondary">
                      <IconLock aria-hidden="true" /> Locked
                    </Badge>
                  )}
                </span>
                <span className="text-xs text-runic-secondary">{entry.detail}</span>
              </div>
              <span className="font-medium tabular-nums">{entry.time}</span>
              <div className="flex min-w-0 flex-col gap-1">
                <SegmentedMeter
                  total={entry.total}
                  showCount
                  segments={[
                    { value: entry.filled[0], color: tank, label: "tanks" },
                    { value: entry.filled[1], color: healer, label: "healers" },
                    { value: entry.filled[2], color: damage, label: "damage" },
                  ]}
                />
                <span className="text-xs text-runic-secondary">
                  {entry.host}, {entry.note}
                </span>
              </div>
            </div>
          ))}
        </DayGroup>
      ))}
    </DayLedger>
  );
}
