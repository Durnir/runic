"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardSection,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  Label,
  Notice,
  RadioGroup,
  RadioGroupOption,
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
} from "@durnir/rushui";
import { IconCheck } from "@tabler/icons-react";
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

const extraOptions = [
  { value: "bicycle", label: "Bicycle", fare: 150 },
  { value: "car", label: "Car", fare: 790 },
  { value: "breakfast", label: "Breakfast", fare: 165, each: true },
];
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
  const [flexible, setFlexible] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState("");

  const people = Number(passengers);
  const fares = (fareFor("outbound", times.outbound) + fareFor("return", times.return)) * people;
  const addOns =
    extraOptions
      .filter((option) => extras.includes(option.value))
      .reduce((sum, option) => sum + option.fare * (option.each ? people : 1) * 2, 0) +
    (flexible ? 120 * people : 0);
  const total = fares + addOns;
  const travellers = people === 1 ? "1 passenger" : `${people} passengers`;

  function toggle(extra: string, on: boolean) {
    setExtras((current) => (on ? [...current, extra] : current.filter((item) => item !== extra)));
  }
  function book() {
    setConfirming(false);
    setMessage(`Crossing booked for ${travellers}. Your tickets are on their way.`);
  }

  return (
    <div className="@container w-full">
      <Card>
        <CardSection className="grid gap-5">
          <div className="grid gap-3">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#routes">Routes</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#bergen-stavanger">Bergen to Stavanger</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Book</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="grid gap-1">
              <h3 className="text-xl font-bold tracking-tight">
                Bergen <span aria-hidden="true">→</span>
                <span className="sr-only">to</span> Stavanger
              </h3>
              <p className="text-sm text-rush-secondary">Return crossing, about 5 h each way</p>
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
                <TabsContent key={leg} value={leg} className="grid content-start gap-2">
                  <p id={`${leg}-departures`} className="text-rush-secondary">
                    {legs[leg].label}
                  </p>
                  <RadioGroup
                    name={leg}
                    aria-labelledby={`${leg}-departures`}
                    value={times[leg]}
                    onValueChange={(time) => setTimes((current) => ({ ...current, [leg]: time }))}
                  >
                    {legs[leg].departures.map((departure: Departure) => (
                      <RadioGroupOption
                        key={departure.time}
                        value={departure.time}
                        description={
                          departure.seats
                            ? `Arrives ${departure.arrives}, ${departure.seats} seats left`
                            : `Arrives ${departure.arrives}`
                        }
                        detail={nok(departure.fare)}
                      >
                        {departure.time}
                      </RadioGroupOption>
                    ))}
                  </RadioGroup>
                </TabsContent>
              ))}
            </Tabs>

            <div className="grid min-w-0 content-start gap-5">
              <Field label="Passengers">
                <Select
                  items={passengerItems}
                  value={passengers}
                  onValueChange={(value) => value && setPassengers(value)}
                  name="passengers"
                >
                  <SelectTrigger className="w-full">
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
              </Field>

              <fieldset className="grid gap-2">
                <legend className="mb-3 text-[0.9375rem] font-semibold">Extras, each way</legend>
                {extraOptions.map((option) => (
                  <div key={option.value} className="flex items-center justify-between gap-3">
                    <Label>
                      <Checkbox
                        name="extras"
                        value={option.value}
                        checked={extras.includes(option.value)}
                        onCheckedChange={(on) => toggle(option.value, on)}
                        aria-describedby={`${option.value}-fare`}
                      />
                      {option.label}
                    </Label>
                    <span id={`${option.value}-fare`} className="tabular-nums">
                      {nok(option.fare)}
                      {option.each && " each"}
                    </span>
                  </div>
                ))}
              </fieldset>

              <div className="grid gap-3">
                <Label className="justify-between gap-3">
                  Flexible ticket
                  <Switch
                    name="flexible"
                    checked={flexible}
                    onCheckedChange={setFlexible}
                    aria-describedby="change-terms"
                  />
                </Label>
                <Notice id="change-terms">
                  {flexible
                    ? "Free changes until 24 h before departure."
                    : `Changes cost ${nok(250)} per passenger.`}
                </Notice>
              </div>
            </div>
          </div>
        </CardSection>
        <CardSection className="grid gap-2">
          <div className="grid gap-4 @min-[40rem]:flex @min-[40rem]:items-end @min-[40rem]:justify-between">
            <div className="grid gap-1">
              <p className="text-sm text-rush-secondary">Total for {travellers}</p>
              <p className="text-2xl font-extrabold tracking-tight tabular-nums">{nok(total)}</p>
              <p className="text-sm text-rush-secondary tabular-nums">
                Fares {nok(fares)}, extras {nok(addOns)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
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
                  <dl className="grid gap-(--rush-gap) text-sm">
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3">
                      <dt>Outbound, Sat 9 Jan</dt>
                      <dd className="tabular-nums">{times.outbound}</dd>
                    </div>
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3">
                      <dt>Return, Sun 17 Jan</dt>
                      <dd className="tabular-nums">{times.return}</dd>
                    </div>
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3 font-semibold">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{nok(total)}</dd>
                    </div>
                  </dl>
                  <DialogFooter>
                    <DialogClose render={<Button variant="secondary" />}>Go back</DialogClose>
                    <Button lead={<IconCheck />} onClick={book}>
                      Confirm booking
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <p role="status" className="text-sm text-rush-secondary">
            {message}
          </p>
        </CardSection>
      </Card>
    </div>
  );
}
