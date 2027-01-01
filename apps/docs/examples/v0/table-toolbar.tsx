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
import { IconDots, IconDownload } from "@tabler/icons-react";
import { useState } from "react";

const crossings = [
  { id: "FL-204", to: "Vaxholm", time: "07:30", day: "today", seats: 42 },
  { id: "FL-208", to: "Sandhamn", time: "09:40", day: "today", seats: 8 },
  { id: "FL-212", to: "Utö", time: "11:05", day: "today", seats: 0 },
  { id: "FL-216", to: "Sandhamn", time: "13:20", day: "today", seats: 61 },
  { id: "FL-304", to: "Vaxholm", time: "07:45", day: "tomorrow", seats: 88 },
  { id: "FL-309", to: "Utö", time: "10:15", day: "tomorrow", seats: 73 },
];
const harbours = {
  all: "All harbours",
  Vaxholm: "Vaxholm",
  Sandhamn: "Sandhamn",
  Utö: "Utö",
};

export default function Example() {
  const [query, setQuery] = useState("");
  const [harbour, setHarbour] = useState<string | null>("all");
  const [day, setDay] = useState(["today"]);
  const [chosen, setChosen] = useState<string[]>(["FL-208"]);
  const [closed, setClosed] = useState<string[]>(["FL-212"]);
  const rows = crossings.filter(
    (row) =>
      day.includes(row.day) &&
      (harbour === "all" || row.to === harbour) &&
      `${row.id} ${row.to}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const picked = rows.filter((row) => chosen.includes(row.id)).length;
  return (
    <div className="grid w-full gap-2">
      <search aria-label="Crossings" className="flex flex-wrap items-center gap-(--rush-gap)">
        <Input
          size="sm"
          type="search"
          aria-label="Find a crossing"
          placeholder="Find a crossing"
          className="min-w-40 flex-3"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select items={harbours} value={harbour} onValueChange={setHarbour}>
          <SelectTrigger size="sm" aria-label="Harbour" className="w-auto min-w-44 flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent size="sm">
            {Object.entries(harbours).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ToggleGroup
          aria-label="Day"
          size="sm"
          value={day}
          onValueChange={(next) => next.length > 0 && setDay(next)}
        >
          <ToggleGroupItem value="today">Today</ToggleGroupItem>
          <ToggleGroupItem value="tomorrow">Tomorrow</ToggleGroupItem>
        </ToggleGroup>
        <Button size="sm" lead={<IconDownload />}>
          Export
        </Button>
      </search>
      <Table density="compact" aria-label="Crossings">
        <TableHeader>
          <TableRow>
            <TableHead scope="col" className="w-px">
              <Checkbox
                size="sm"
                aria-label="Select every crossing shown"
                checked={rows.length > 0 && picked === rows.length}
                indeterminate={picked > 0 && picked < rows.length}
                onCheckedChange={(on) => setChosen(on ? rows.map((row) => row.id) : [])}
              />
            </TableHead>
            <TableHead scope="col">Crossing</TableHead>
            <TableHead scope="col">To</TableHead>
            <TableHead scope="col">Departs</TableHead>
            <TableHead scope="col" className="text-end">
              Seats left
            </TableHead>
            <TableHead scope="col">Booking open</TableHead>
            <TableHead scope="col">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ id, to, time, seats }) => {
            const selected = chosen.includes(id);
            return (
              <TableRow key={id} data-state={selected ? "selected" : undefined}>
                <TableCell>
                  <Checkbox
                    size="sm"
                    aria-label={`Select ${id} to ${to}`}
                    checked={selected}
                    onCheckedChange={(on) =>
                      setChosen((current) =>
                        on ? [...current, id] : current.filter((other) => other !== id),
                      )
                    }
                  />
                </TableCell>
                <TableCell className="font-semibold tabular-nums">{id}</TableCell>
                <TableCell>{to}</TableCell>
                <TableCell className="tabular-nums">{time}</TableCell>
                <TableCell className="text-end tabular-nums">
                  {seats === 0 ? <Badge variant="secondary">Full</Badge> : seats}
                </TableCell>
                <TableCell>
                  <Switch
                    size="sm"
                    aria-label={`Booking open for ${id}`}
                    checked={!closed.includes(id)}
                    onCheckedChange={(on) =>
                      setClosed((current) =>
                        on ? current.filter((other) => other !== id) : [...current, id],
                      )
                    }
                  />
                </TableCell>
                <TableCell className="text-end">
                  <Button variant="ghost" size="icon-xs" aria-label={`More for ${id}`}>
                    <IconDots aria-hidden="true" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-rush-secondary">
                No crossings match. Clear the search or pick another harbour.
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
