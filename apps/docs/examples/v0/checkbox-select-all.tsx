"use client";

import { Checkbox, Label } from "@durnir/rushui";
import { useState } from "react";

const harbours = ["Vaxholm", "Sandhamn", "Utö"];

export default function Example() {
  const [selected, setSelected] = useState(["Vaxholm"]);
  const all = selected.length === harbours.length;
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-3 text-sm font-semibold">Departure alerts</legend>
      <Label>
        <Checkbox
          checked={all}
          indeterminate={selected.length > 0 && !all}
          onCheckedChange={(checked) => setSelected(checked ? harbours : [])}
        />
        All harbours
      </Label>
      <div className="grid gap-3 ps-14">
        {harbours.map((harbour) => (
          <Label key={harbour}>
            <Checkbox
              name="harbours"
              value={harbour}
              checked={selected.includes(harbour)}
              onCheckedChange={(checked) =>
                setSelected((current) =>
                  checked ? [...current, harbour] : current.filter((item) => item !== harbour),
                )
              }
            />
            {harbour}
          </Label>
        ))}
      </div>
    </fieldset>
  );
}
