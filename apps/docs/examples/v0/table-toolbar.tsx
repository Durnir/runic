"use client";

import {
  Badge,
  Button,
  Checkbox,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@durnir/rushui";
import { IconDownload, IconPlus } from "@tabler/icons-react";
import { useState } from "react";

const menu = [
  { name: "Porridge", section: "Breakfast", time: "07:00", day: "today", left: 22 },
  { name: "Almond croissant", section: "Bakery", time: "07:30", day: "today", left: 8 },
  { name: "Leek soup", section: "Lunch", time: "11:30", day: "today", left: 0 },
  { name: "Cheese scone", section: "Bakery", time: "09:00", day: "today", left: 16 },
  { name: "Baked eggs", section: "Breakfast", time: "08:00", day: "tomorrow", left: 30 },
  { name: "Squash salad", section: "Lunch", time: "11:30", day: "tomorrow", left: 24 },
];
const sections = {
  all: "All sections",
  Breakfast: "Breakfast",
  Bakery: "Bakery",
  Lunch: "Lunch",
};

export default function Example() {
  const [query, setQuery] = useState("");
  const [section, setSection] = useState<string | null>("all");
  const [day, setDay] = useState(["today"]);
  const [chosen, setChosen] = useState<string[]>(["Almond croissant"]);
  const [paused, setPaused] = useState<string[]>(["Leek soup"]);
  const [added, setAdded] = useState<Record<string, number>>({});
  const rows = menu.filter(
    (row) =>
      day.includes(row.day) &&
      (section === "all" || row.section === section) &&
      row.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const picked = rows.filter((row) => chosen.includes(row.name)).length;
  return (
    <div data-rush-density="compact" className="grid w-full gap-2">
      <search aria-label="Menu items" className="flex flex-wrap items-center gap-(--rush-gap)">
        <Input
          type="search"
          aria-label="Find an item"
          placeholder="Find an item"
          className="min-w-40 flex-3"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select items={sections} value={section} onValueChange={setSection}>
          <SelectTrigger aria-label="Section" className="w-auto min-w-44 flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent density="compact">
            {Object.entries(sections).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ToggleGroup
          aria-label="Day"
          value={day}
          onValueChange={(next) => next.length > 0 && setDay(next)}
        >
          <ToggleGroupItem value="today">Today</ToggleGroupItem>
          <ToggleGroupItem value="tomorrow">Tomorrow</ToggleGroupItem>
        </ToggleGroup>
        <Button lead={<IconDownload />}>Export</Button>
      </search>
      <Table aria-label="Menu items">
        <TableHeader>
          <TableRow>
            <TableHead scope="col" className="w-px">
              <Checkbox
                aria-label="Select every item shown"
                checked={rows.length > 0 && picked === rows.length}
                indeterminate={picked > 0 && picked < rows.length}
                onCheckedChange={(on) => setChosen(on ? rows.map((row) => row.name) : [])}
              />
            </TableHead>
            <TableHead scope="col">Item</TableHead>
            <TableHead scope="col">Section</TableHead>
            <TableHead scope="col">From</TableHead>
            <TableHead scope="col" className="text-end">
              Left
            </TableHead>
            <TableHead scope="col">On sale</TableHead>
            <TableHead scope="col">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ name, section: part, time, left }) => {
            const selected = chosen.includes(name);
            const stock = left + (added[name] ?? 0);
            return (
              <TableRow key={name} data-state={selected ? "selected" : undefined}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${name}`}
                    checked={selected}
                    onCheckedChange={(on) =>
                      setChosen((current) =>
                        on ? [...current, name] : current.filter((other) => other !== name),
                      )
                    }
                  />
                </TableCell>
                <TableCell className="font-semibold">{name}</TableCell>
                <TableCell>{part}</TableCell>
                <TableCell className="tabular-nums">{time}</TableCell>
                <TableCell className="text-end tabular-nums">
                  {stock === 0 ? <Badge variant="secondary">Sold out</Badge> : stock}
                </TableCell>
                <TableCell>
                  <Switch
                    aria-label={`${name} on sale`}
                    checked={!paused.includes(name)}
                    onCheckedChange={(on) =>
                      setPaused((current) =>
                        on ? current.filter((other) => other !== name) : [...current, name],
                      )
                    }
                  />
                </TableCell>
                <TableCell className="text-end">
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Add 10 to ${name}`}
                    onClick={() =>
                      setAdded((current) => ({ ...current, [name]: (current[name] ?? 0) + 10 }))
                    }
                  >
                    <IconPlus aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-rush-secondary">
                No items match. Clear the search or pick another section.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <p aria-live="polite" className="text-sm text-rush-secondary">
        {picked} of {rows.length} selected
      </p>
    </div>
  );
}
