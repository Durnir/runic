"use client";

import {
  Button,
  Checkbox,
  Field,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";

const harbours = { vaxholm: "Vaxholm", sandhamn: "Sandhamn", uto: "Utö" };

export default function Example() {
  return (
    <div className="grid w-full max-w-2xl gap-8 sm:grid-cols-2">
      {(["comfortable", "compact"] as const).map((density) => (
        <section
          key={density}
          data-rush-density={density}
          aria-label={density}
          className="grid content-start gap-2"
        >
          <p className="text-sm font-semibold text-rush-secondary first-letter:uppercase">
            {density}
          </p>
          <Field label="Arrival harbour">
            <Select items={harbours} defaultValue="sandhamn">
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent density={density}>
                {Object.entries(harbours).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Booking code">
            <Input autoComplete="off" defaultValue="FL-208" />
          </Field>
          <Label className="my-1 w-fit">
            <Checkbox defaultChecked />
            Remember this trip
          </Label>
          <div className="flex flex-wrap gap-2">
            <Button>Find trip</Button>
            <Button variant="secondary">Clear</Button>
          </div>
        </section>
      ))}
    </div>
  );
}
