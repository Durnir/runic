"use client";

import {
  Button,
  Field,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Spinner,
  Textarea,
} from "@durnir/rushui";
import { type FormEvent, useEffect, useRef, useState } from "react";

const guests = ["1", "2", "3", "4", "5", "6"].map((value) => ({
  value,
  label: value === "1" ? "1 guest" : `${value} guests`,
}));
const times = ["09:00", "10:30", "12:00", "13:30"].map((value) => ({ value, label: value }));

const empty = { name: "", phone: "", guests: "2", time: "", note: "" };
type Booking = typeof empty;
type Errors = Partial<Record<"name" | "phone" | "time", string>>;

function check(booking: Booking, taken: string[]): Errors {
  const errors: Errors = {};
  if (!booking.name.trim()) errors.name = "Enter the name for the booking.";
  if (booking.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Enter a phone number with at least 7 digits.";
  }
  if (!booking.time) errors.time = "Choose a time.";
  else if (taken.includes(booking.time)) {
    errors.time = `${booking.time} has just been booked. Choose another time.`;
  }
  return errors;
}

/** Stands in for your server. Someone else has just taken 12:00. */
const send = (booking: Booking) =>
  new Promise<"booked" | "taken">((resolve) =>
    setTimeout(() => resolve(booking.time === "12:00" ? "taken" : "booked"), 1200),
  );

export default function Example() {
  const [booking, setBooking] = useState(empty);
  const [taken, setTaken] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<"edit" | "sending" | "booked">("edit");
  const name = useRef<HTMLInputElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const time = useRef<HTMLButtonElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);

  // Nothing is marked wrong until the first press. After that, errors clear as they are fixed.
  const errors = submitted ? check(booking, taken) : {};
  const sending = step === "sending";

  // The form leaves once the table is booked, so focus moves to what replaced it.
  useEffect(() => {
    if (step === "booked") summary.current?.focus();
  }, [step]);

  const set = (change: Partial<Booking>) => setBooking((current) => ({ ...current, ...change }));

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    setSubmitted(true);
    const found = check(booking, taken);
    if (found.name) return name.current?.focus();
    if (found.phone) return phone.current?.focus();
    if (found.time) return time.current?.focus();
    setStep("sending");
    if ((await send(booking)) === "booked") return setStep("booked");
    setTaken((current) => [...current, booking.time]);
    setStep("edit");
    time.current?.focus();
  }

  if (step === "booked") {
    const rows = [
      ["Name", booking.name],
      ["Guests", booking.guests],
      ["Phone", booking.phone],
    ];
    return (
      <div className="mx-auto grid w-full max-w-md gap-4">
        <div className="grid gap-1">
          <h3 ref={summary} tabIndex={-1} className="text-xl font-bold tracking-tight outline-none">
            Table booked for {booking.time}
          </h3>
          <p className="text-sm text-rush-secondary">
            Saturday 9 January at Halfmoon Café. We hold your table for 15 minutes.
          </p>
        </div>
        <dl className="grid gap-(--rush-gap) text-sm">
          {rows.map(([term, detail]) => (
            <div
              key={term}
              className="flex min-h-11 items-center justify-between gap-4 rounded-rush bg-rush-muted px-3 py-2"
            >
              <dt>{term}</dt>
              <dd className="min-w-0 text-end font-semibold wrap-anywhere">{detail}</dd>
            </div>
          ))}
        </dl>
        <Button
          variant="secondary"
          className="justify-self-start"
          onClick={() => {
            setSubmitted(false);
            setStep("edit");
          }}
        >
          Change booking
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-labelledby="booking-title"
      className="mx-auto grid w-full max-w-md gap-4"
    >
      <div className="grid gap-1">
        <h3 id="booking-title" className="text-xl font-bold tracking-tight">
          Book a table
        </h3>
        <p className="text-sm text-rush-secondary">Saturday 9 January at Halfmoon Café.</p>
      </div>
      <Field label="Name" error={errors.name}>
        <Input
          ref={name}
          name="name"
          autoComplete="name"
          aria-required="true"
          value={booking.name}
          onChange={(event) => set({ name: event.target.value })}
        />
      </Field>
      <Field label="Phone" description="We only call if something changes." error={errors.phone}>
        <Input
          ref={phone}
          name="phone"
          type="tel"
          autoComplete="tel"
          aria-required="true"
          value={booking.phone}
          onChange={(event) => set({ phone: event.target.value })}
        />
      </Field>
      <div className="grid grid-cols-2 items-start gap-(--rush-gap)">
        <Field label="Guests">
          <Select
            name="guests"
            items={guests}
            value={booking.guests}
            onValueChange={(value) => value && set({ guests: value })}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {guests.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Time" error={errors.time}>
          <Select
            name="time"
            items={times}
            value={booking.time || null}
            onValueChange={(value) => value && set({ time: value })}
          >
            <SelectTrigger ref={time} aria-required="true" className="w-full">
              <SelectValue placeholder="Choose" />
            </SelectTrigger>
            <SelectContent>
              {times.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Field
        label="Requests (optional)"
        description="An allergy, a birthday or a high chair, for example."
      >
        <Textarea
          name="note"
          rows={2}
          value={booking.note}
          onChange={(event) => set({ note: event.target.value })}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={sending} focusableWhenDisabled>
          {sending && <Spinner aria-hidden="true" />}
          {sending ? "Booking…" : "Book table"}
        </Button>
        <p role="status" className="text-sm text-rush-secondary">
          {sending && "Checking that your table is free…"}
        </p>
      </div>
    </form>
  );
}
