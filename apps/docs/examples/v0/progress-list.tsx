"use client";

import { Progress, ProgressLabel, ProgressValue } from "@durnir/rushui";

const photos = [
  { item: "Flat white", value: 100 },
  { item: "Almond croissant", value: 45 },
  { item: "Leek and potato soup", value: 0 },
];

/** Words for the ends of the range, so a finished or queued photo isn’t read as a percentage. */
const describe = (formatted: string | null, value: number | null) =>
  value === 100 ? "Saved" : value === 0 ? "Waiting" : formatted;

export default function Example() {
  return (
    <ul aria-label="Menu photos" className="grid w-full max-w-xs gap-5">
      {photos.map(({ item, value }) => (
        <li key={item}>
          <Progress value={value} getAriaValueText={(text, v) => describe(text, v) ?? text}>
            <ProgressLabel>{item}</ProgressLabel>
            <ProgressValue>{describe}</ProgressValue>
          </Progress>
        </li>
      ))}
    </ul>
  );
}
