"use client";

import {
  Button,
  Checkbox,
  Input,
  Notice,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useToast,
} from "@durnir/rushui";
import { useState } from "react";

const requests = [
  { name: "Theo Marsh", station: "Bar", dates: "14 to 16 January", days: 3 },
  { name: "Nora Quinn", station: "Tables", dates: "18 to 22 January", days: 5 },
  { name: "Sam Whitlock", station: "Kitchen", dates: "22 January", days: 1 },
  { name: "Ruben Castro", station: "Tables", dates: "25 to 26 January", days: 2 },
  { name: "Priya Nair", station: "Tables", dates: "1 to 6 February", days: 6 },
];
const stations = {
  all: "All stations",
  Bar: "Bar",
  Kitchen: "Kitchen",
  Tables: "Tables",
};
const count = (total: number) => `${total} ${total === 1 ? "request" : "requests"}`;

// Columns that fold under the name when the list is narrow.
const wide = "hidden @min-[36rem]:table-cell";

export default function Example() {
  const toast = useToast();
  const [waiting, setWaiting] = useState(requests);
  const [query, setQuery] = useState("");
  const [station, setStation] = useState("all");
  const [chosen, setChosen] = useState<string[]>([]);

  const shown = waiting.filter(
    (request) =>
      (station === "all" || request.station === station) &&
      request.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  // Only rows on screen count, so an action never changes one that a filter hides.
  const picked = shown.filter((request) => chosen.includes(request.name));

  function clear() {
    setQuery("");
    setStation("all");
  }
  function answer(result: "approved" | "declined") {
    setWaiting(waiting.filter((request) => !picked.includes(request)));
    setChosen([]);
    const id = toast.add({
      // One id keeps this to a single toast, which undoes the latest answer.
      id: "requests",
      type: "success",
      title: `${count(picked.length)} ${result}`,
      timeout: 0,
      actionProps: {
        children: "Undo",
        onClick() {
          setWaiting(waiting);
          toast.close(id);
        },
      },
    });
  }

  return (
    <div className="@container grid w-full gap-3">
      <search aria-label="Time off requests" className="flex flex-wrap gap-(--rush-gap)">
        <Input
          type="search"
          name="person"
          autoComplete="off"
          aria-label="Find a person"
          placeholder="Find a person"
          className="min-w-40 flex-2"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Select
          items={stations}
          value={station}
          onValueChange={(value) => value && setStation(value)}
        >
          <SelectTrigger aria-label="Station" className="min-w-40 flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(stations).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </search>

      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p role="status" className="text-sm text-rush-secondary tabular-nums">
          {picked.length > 0
            ? `${picked.length} of ${count(shown.length)} chosen`
            : `${count(shown.length)} waiting`}
        </p>
        <div className="flex gap-(--rush-gap)">
          <Button
            size="sm"
            variant="secondary"
            disabled={picked.length === 0}
            focusableWhenDisabled
            onClick={() => answer("declined")}
          >
            Decline{picked.length > 0 && ` ${picked.length}`}
          </Button>
          <Button
            size="sm"
            disabled={picked.length === 0}
            focusableWhenDisabled
            onClick={() => answer("approved")}
          >
            Approve{picked.length > 0 && ` ${picked.length}`}
          </Button>
        </div>
      </div>

      {shown.length > 0 ? (
        <Table aria-label="Time off requests">
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="w-px">
                <Checkbox
                  aria-label="Choose every request shown"
                  checked={picked.length === shown.length}
                  indeterminate={picked.length > 0 && picked.length < shown.length}
                  onCheckedChange={(on) => setChosen(on ? shown.map(({ name }) => name) : [])}
                />
              </TableHead>
              <TableHead scope="col">Name</TableHead>
              <TableHead scope="col" className={wide}>
                Station
              </TableHead>
              <TableHead scope="col" className={wide}>
                Dates
              </TableHead>
              <TableHead scope="col" className="text-end">
                Days
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((request) => {
              const selected = picked.includes(request);
              return (
                <TableRow key={request.name} data-state={selected ? "selected" : undefined}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Choose ${request.name}`}
                      checked={selected}
                      onCheckedChange={(on) =>
                        setChosen((current) =>
                          on
                            ? [...current, request.name]
                            : current.filter((name) => name !== request.name),
                        )
                      }
                    />
                  </TableCell>
                  <TableCell className="w-full whitespace-normal">
                    <span className="font-semibold">{request.name}</span>
                    <span className="block text-sm text-rush-secondary @min-[36rem]:hidden">
                      {request.station}, {request.dates}
                    </span>
                  </TableCell>
                  <TableCell className={wide}>{request.station}</TableCell>
                  <TableCell className={wide}>{request.dates}</TableCell>
                  <TableCell className="text-end tabular-nums">{request.days}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      ) : waiting.length > 0 ? (
        <Notice
          variant="empty"
          action={
            <Button size="sm" variant="secondary" onClick={clear}>
              Clear filters
            </Button>
          }
        >
          <p className="font-semibold">No requests match</p>
          <p>Try another name, or look at every station.</p>
        </Notice>
      ) : (
        <Notice variant="empty">
          <p className="font-semibold">Every request has an answer</p>
          <p>New ones appear here when someone asks for time off.</p>
        </Notice>
      )}
    </div>
  );
}
