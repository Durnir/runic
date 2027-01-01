"use client";

import { Checkbox, Label } from "@durnir/rushui";
import { useState } from "react";

const stations = ["Bar", "Kitchen", "Tables"];

export default function Example() {
  const [selected, setSelected] = useState(["Bar"]);
  const all = selected.length === stations.length;
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-3 text-sm font-semibold">Open shift alerts</legend>
      <Label>
        <Checkbox
          checked={all}
          indeterminate={selected.length > 0 && !all}
          onCheckedChange={(checked) => setSelected(checked ? stations : [])}
        />
        All stations
      </Label>
      <div className="grid gap-3 ps-14">
        {stations.map((station) => (
          <Label key={station}>
            <Checkbox
              name="stations"
              value={station}
              checked={selected.includes(station)}
              onCheckedChange={(checked) =>
                setSelected((current) =>
                  checked ? [...current, station] : current.filter((item) => item !== station),
                )
              }
            />
            {station}
          </Label>
        ))}
      </div>
    </fieldset>
  );
}
