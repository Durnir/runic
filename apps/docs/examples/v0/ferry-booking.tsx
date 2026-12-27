"use client";

import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Label,
  Notice,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
} from "@durnir/runic";
import { useState } from "react";

type Departure = { time: string; arrives: string; fare: number; seats?: number };

const legs = {
  outbound: {
    label: "Sat 9 Jan from Bergen",
    departures: [
      { time: "07:30", arrives: "12:30", fare: 590 },
      { time: "11:15", arrives: "16:15", fare: 490 },
      { time: "16:45", arrives: "21:45", fare: 640, seats: 3 },
    ],
  },
  return: {
    label: "Sun 17 Jan from Stavanger",
    departures: [
      { time: "08:00", arrives: "13:00", fare: 540 },
      { time: "12:30", arrives: "17:30", fare: 490 },
      { time: "17:15", arrives: "22:15", fare: 610 },
    ],
  },
} satisfies Record<string, { label: string; departures: Departure[] }>;

type Leg = keyof typeof legs;

const extraFares: Record<string, number> = { bicycle: 150, car: 790, pet: 200 };
const passengerItems = ["1", "2", "3", "4", "5", "6"].map((value) => ({
  value,
  label: value === "1" ? "1 passenger" : `${value} passengers`,
}));

const nok = (amount: number) => `NOK ${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
const fareFor = (leg: Leg, time: string) =>
  legs[leg].departures.find((departure) => departure.time === time)?.fare ?? 0;

export default function Example() {
  const [times, setTimes] = useState<Record<Leg, string>>({ outbound: "07:30", return: "12:30" });
  const [extras, setExtras] = useState<string[]>(["bicycle"]);
  const [passengers, setPassengers] = useState("2");
  const [breakfast, setBreakfast] = useState(false);
  const [flexible, setFlexible] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState("");

  const people = Number(passengers);
  const fares = (fareFor("outbound", times.outbound) + fareFor("return", times.return)) * people;
  const addOns =
    extras.reduce((sum, extra) => sum + (extraFares[extra] ?? 0) * 2, 0) +
    (breakfast ? 165 * people * 2 : 0) +
    (flexible ? 120 * people : 0);
  const total = fares + addOns;
  const travellers = people === 1 ? "1 passenger" : `${people} passengers`;

  function book() {
    setConfirming(false);
    setMessage(`Crossing booked for ${travellers}. Your tickets are on their way.`);
  }

  return (
    <div className="@container w-full">
      <Card className="gap-5 p-4">
        <div className="grid gap-3">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#routes">Routes</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#bergen-stavanger">Bergen–Stavanger</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Book</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="grid gap-1">
            <h3 className="text-xl font-semibold tracking-tight">
              Bergen <span aria-hidden="true">→</span>
              <span className="sr-only">to</span> Stavanger
            </h3>
            <p className="text-sm text-runic-secondary">Return crossing, about 5 h each way</p>
          </div>
        </div>

        <div className="grid gap-6 @min-[40rem]:grid-cols-2">
          <Tabs defaultValue="outbound" className="min-w-0 gap-3">
            <TabsList aria-label="Journey" className="w-full">
              <TabsTrigger value="outbound" className="flex-1">
                Outbound
              </TabsTrigger>
              <TabsTrigger value="return" className="flex-1">
                Return
              </TabsTrigger>
            </TabsList>
            {(Object.keys(legs) as Leg[]).map((leg) => (
              <TabsContent key={leg} value={leg} className="grid content-start gap-1">
                <p id={`${leg}-departures`} className="text-runic-secondary">
                  {legs[leg].label}
                </p>
                <RadioGroup
                  name={leg}
                  aria-labelledby={`${leg}-departures`}
                  value={times[leg]}
                  onValueChange={(time) => setTimes((current) => ({ ...current, [leg]: time }))}
                  className="gap-0 divide-y divide-dashed divide-runic-border"
                >
                  {legs[leg].departures.map((departure: Departure) => (
                    <Label
                      key={departure.time}
                      className="flex min-h-11 w-full cursor-pointer items-center gap-3 py-2.5 leading-normal"
                    >
                      <RadioGroupItem value={departure.time} />
                      <span className="grid min-w-0 flex-1">
                        <span className="font-runic-mono font-semibold tabular-nums">
                          {departure.time}
                        </span>
                        <span className="text-xs font-normal text-runic-secondary">
                          Arrives {departure.arrives}
                        </span>
                      </span>
                      {departure.seats ? (
                        <Badge variant="warning">{departure.seats} seats left</Badge>
                      ) : null}
                      <span className="font-runic-mono tabular-nums">{nok(departure.fare)}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </TabsContent>
            ))}
          </Tabs>

          <div className="grid min-w-0 content-start gap-5">
            <div className="grid gap-2">
              <p id="travelling-with" className="text-sm font-medium">
                Travelling with
              </p>
              <ToggleGroup
                aria-labelledby="travelling-with"
                aria-describedby="extra-fares"
                multiple
                value={extras}
                onValueChange={setExtras}
                variant="outline"
                spacing={0}
                className="w-full"
              >
                <ToggleGroupItem value="bicycle" className="flex-1 px-2">
                  Bicycle
                </ToggleGroupItem>
                <ToggleGroupItem value="car" className="flex-1 px-2">
                  Car
                </ToggleGroupItem>
                <ToggleGroupItem value="pet" className="flex-1 px-2">
                  Pet
                </ToggleGroupItem>
              </ToggleGroup>
              <p id="extra-fares" className="text-xs text-runic-secondary">
                Each way: bicycle {nok(150)}, car {nok(790)}, pet {nok(200)}
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="passengers">Passengers</Label>
              <Select
                items={passengerItems}
                value={passengers}
                onValueChange={(value) => value && setPassengers(value)}
                name="passengers"
              >
                <SelectTrigger id="passengers" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {passengerItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <div className="grid divide-y divide-dashed divide-runic-border border-y border-dashed border-runic-border">
                <div className="flex min-h-11 items-center justify-between gap-3 py-2">
                  <Label>
                    <Checkbox name="breakfast" checked={breakfast} onCheckedChange={setBreakfast} />
                    Breakfast
                  </Label>
                  <span className="font-runic-mono text-xs text-runic-secondary tabular-nums">
                    {nok(165)} each
                  </span>
                </div>
                <Label className="flex min-h-11 justify-between gap-3 py-2">
                  Flexible ticket
                  <Switch
                    name="flexible"
                    checked={flexible}
                    onCheckedChange={setFlexible}
                    aria-describedby="change-terms"
                  />
                </Label>
              </div>
              <Notice id="change-terms">
                {flexible
                  ? "Free changes until 24 h before departure."
                  : `Changes cost ${nok(250)} per passenger.`}
              </Notice>
            </div>
          </div>
        </div>

        <div className="grid gap-4 border-t border-dashed border-runic-border pt-4 @min-[40rem]:flex @min-[40rem]:items-end @min-[40rem]:justify-between">
          <div className="grid gap-1">
            <p className="text-sm text-runic-secondary">Total for {travellers}</p>
            <p className="font-runic-mono text-2xl font-semibold tabular-nums">{nok(total)}</p>
            <p className="font-runic-mono text-xs text-runic-secondary tabular-nums">
              Fares {nok(fares)} · Extras {nok(addOns)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setMessage("Saved to your trips. Prices are held for 24 hours.")}
            >
              Save for later
            </Button>
            <Dialog open={confirming} onOpenChange={setConfirming}>
              <DialogTrigger render={<Button size="lg" />}>Book crossing</DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm your crossing</DialogTitle>
                  <DialogDescription>
                    Bergen to Stavanger and back for {travellers}.
                  </DialogDescription>
                </DialogHeader>
                <dl className="grid gap-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt>Outbound, Sat 9 Jan</dt>
                    <dd className="font-runic-mono tabular-nums">{times.outbound}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt>Return, Sun 17 Jan</dt>
                    <dd className="font-runic-mono tabular-nums">{times.return}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-dashed border-runic-border pt-2 font-semibold">
                    <dt>Total</dt>
                    <dd className="font-runic-mono tabular-nums">{nok(total)}</dd>
                  </div>
                </dl>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>Go back</DialogClose>
                  <Button onClick={book}>Confirm booking</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <p role="status" className="-mt-2 text-sm text-runic-secondary">
          {message}
        </p>
      </Card>
    </div>
  );
}
