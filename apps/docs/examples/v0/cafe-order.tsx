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

type Choice = { value: string; label: string; price: number; description: string };

// Prices are in pence, for one person.
const courses = {
  drink: {
    tab: "Drink",
    label: "One drink each",
    choices: [
      {
        value: "flat-white",
        label: "Flat white",
        price: 340,
        description: "A double shot with steamed milk",
      },
      {
        value: "oat-latte",
        label: "Oat latte",
        price: 390,
        description: "A double shot with oat milk",
      },
      {
        value: "earl-grey",
        label: "Pot of Earl Grey",
        price: 320,
        description: "Loose leaf, with milk or lemon",
      },
    ],
  },
  food: {
    tab: "Food",
    label: "One dish each",
    choices: [
      {
        value: "croissant",
        label: "Almond croissant",
        price: 360,
        description: "Warmed just before you collect",
      },
      {
        value: "scone",
        label: "Cheese scone",
        price: 310,
        description: "With butter and tomato chutney",
      },
      {
        value: "porridge",
        label: "Porridge",
        price: 450,
        description: "With honey and toasted seeds",
      },
    ],
  },
} satisfies Record<string, { tab: string; label: string; choices: Choice[] }>;

type Course = keyof typeof courses;

const extraOptions = [
  { value: "juice", label: "Orange juice", price: 280, each: true },
  { value: "fruit", label: "Fruit salad", price: 350, each: true },
  { value: "paper", label: "Weekend paper", price: 350 },
];
const peopleItems = ["1", "2", "3", "4", "5", "6"].map((value) => ({
  value,
  label: value === "1" ? "1 person" : `${value} people`,
}));
const cupSaving = 25;

const pounds = (pence: number) => `£${(pence / 100).toFixed(2)}`;
const choiceFor = (course: Course, value: string) =>
  courses[course].choices.find((choice) => choice.value === value) ?? courses[course].choices[0];

export default function Example() {
  const [chosen, setChosen] = useState<Record<Course, string>>({
    drink: "flat-white",
    food: "croissant",
  });
  const [extras, setExtras] = useState<string[]>(["juice"]);
  const [people, setPeople] = useState("2");
  const [ownCups, setOwnCups] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState("");

  const count = Number(people);
  const drink = choiceFor("drink", chosen.drink);
  const food = choiceFor("food", chosen.food);
  const breakfast = (drink.price + food.price - (ownCups ? cupSaving : 0)) * count;
  const added = extraOptions.filter((option) => extras.includes(option.value));
  const addOns = added.reduce((sum, option) => sum + option.price * (option.each ? count : 1), 0);
  const total = breakfast + addOns;
  const guests = count === 1 ? "1 person" : `${count} people`;

  function toggle(extra: string, on: boolean) {
    setExtras((current) => (on ? [...current, extra] : current.filter((item) => item !== extra)));
  }
  function order() {
    setConfirming(false);
    setMessage(`Order placed for ${guests}. Collect it from 09:15.`);
  }

  return (
    <div className="@container w-full">
      <Card>
        <CardSection className="grid gap-5">
          <div className="grid gap-3">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#menu">Menu</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#breakfast">Breakfast</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Order</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="grid gap-1">
              <h3 className="text-xl font-bold tracking-tight">Breakfast to collect</h3>
              <p className="text-sm text-rush-secondary">Saturday 9 January, ready from 09:15</p>
            </div>
          </div>

          <div className="grid gap-6 @min-[40rem]:grid-cols-2">
            <Tabs defaultValue="drink" className="min-w-0 gap-3">
              <TabsList aria-label="Breakfast" className="w-full">
                {(Object.keys(courses) as Course[]).map((course) => (
                  <TabsTrigger key={course} value={course} className="flex-1">
                    {courses[course].tab}
                  </TabsTrigger>
                ))}
              </TabsList>
              {(Object.keys(courses) as Course[]).map((course) => (
                <TabsContent key={course} value={course} className="grid content-start gap-2">
                  <p id={`${course}-choices`} className="text-rush-secondary">
                    {courses[course].label}
                  </p>
                  <RadioGroup
                    name={course}
                    aria-labelledby={`${course}-choices`}
                    value={chosen[course]}
                    onValueChange={(value) =>
                      setChosen((current) => ({ ...current, [course]: value }))
                    }
                  >
                    {courses[course].choices.map((choice) => (
                      <RadioGroupOption
                        key={choice.value}
                        value={choice.value}
                        description={choice.description}
                        detail={pounds(choice.price)}
                      >
                        {choice.label}
                      </RadioGroupOption>
                    ))}
                  </RadioGroup>
                </TabsContent>
              ))}
            </Tabs>

            <div className="grid min-w-0 content-start gap-5">
              <Field label="People">
                <Select
                  items={peopleItems}
                  value={people}
                  onValueChange={(value) => value && setPeople(value)}
                  name="people"
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {peopleItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <fieldset className="grid gap-2">
                <legend className="mb-3 text-[0.9375rem] font-semibold">Extras</legend>
                {extraOptions.map((option) => (
                  <div key={option.value} className="flex items-center justify-between gap-3">
                    <Label>
                      <Checkbox
                        name="extras"
                        value={option.value}
                        checked={extras.includes(option.value)}
                        onCheckedChange={(on) => toggle(option.value, on)}
                        aria-describedby={`${option.value}-price`}
                      />
                      {option.label}
                    </Label>
                    <span id={`${option.value}-price`} className="tabular-nums">
                      {pounds(option.price)}
                      {option.each && " each"}
                    </span>
                  </div>
                ))}
              </fieldset>

              <div className="grid gap-3">
                <Label className="justify-between gap-3">
                  Bring our own cups
                  <Switch
                    name="own-cups"
                    checked={ownCups}
                    onCheckedChange={setOwnCups}
                    aria-describedby="cup-note"
                  />
                </Label>
                <Notice id="cup-note">
                  {ownCups
                    ? `Hand them over at the bar. You save ${cupSaving}p a drink.`
                    : "Your drinks come in paper cups with lids."}
                </Notice>
              </div>
            </div>
          </div>
        </CardSection>
        <CardSection className="grid gap-2">
          <div className="grid gap-4 @min-[40rem]:flex @min-[40rem]:items-end @min-[40rem]:justify-between">
            <div className="grid gap-1">
              <p className="text-sm text-rush-secondary">Total for {guests}</p>
              <p className="text-2xl font-extrabold tracking-tight tabular-nums">{pounds(total)}</p>
              <p className="text-sm text-rush-secondary tabular-nums">
                Breakfast {pounds(breakfast)}, extras {pounds(addOns)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setMessage("Saved to your orders. Place it by 09:00 on Saturday.")}
              >
                Save for later
              </Button>
              <Dialog open={confirming} onOpenChange={setConfirming}>
                <DialogTrigger render={<Button size="lg" />}>Place order</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Confirm your order</DialogTitle>
                    <DialogDescription>
                      Breakfast for {guests}, to collect on Saturday from 09:15.
                    </DialogDescription>
                  </DialogHeader>
                  <dl className="grid gap-(--rush-gap) text-sm">
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3">
                      <dt>Drink</dt>
                      <dd>{drink.label}</dd>
                    </div>
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3">
                      <dt>Food</dt>
                      <dd>{food.label}</dd>
                    </div>
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3 py-2">
                      <dt>Extras</dt>
                      <dd className="text-right">
                        {added.map((option) => option.label).join(", ") || "None"}
                      </dd>
                    </div>
                    <div className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3 font-semibold">
                      <dt>Total</dt>
                      <dd className="tabular-nums">{pounds(total)}</dd>
                    </div>
                  </dl>
                  <DialogFooter>
                    <DialogClose render={<Button variant="secondary" />}>Go back</DialogClose>
                    <Button lead={<IconCheck />} onClick={order}>
                      Confirm order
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
