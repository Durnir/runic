"use client";

import { Button, Field, Input, Notice, Spinner, useToast } from "@durnir/rushui";
import { type FormEvent, useRef, useState } from "react";

export default function Example() {
  const toast = useToast();
  const [step, setStep] = useState<"edit" | "saving" | "failed">("edit");
  const attempts = useRef(0);
  const saving = step === "saving";

  /** Stands in for your server. Every other save fails, to show both results. */
  const save = () =>
    new Promise<boolean>((resolve) => {
      attempts.current += 1;
      setTimeout(() => resolve(attempts.current % 2 === 0), 1000);
    });

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    setStep("saving");
    if (await save()) {
      setStep("edit");
      toast.add({ type: "success", title: "Friday’s hours saved" });
    } else {
      setStep("failed");
    }
  }

  return (
    <form
      onSubmit={submit}
      aria-labelledby="hours-title"
      className="grid w-full max-w-md content-start gap-4"
    >
      <h3 id="hours-title" className="font-semibold">
        Friday’s opening hours
      </h3>
      <div className="grid grid-cols-2 gap-(--rush-gap)">
        <Field label="Opens">
          <Input name="opens" type="time" defaultValue="07:00" required />
        </Field>
        <Field label="Closes">
          <Input name="closes" type="time" defaultValue="21:00" required />
        </Field>
      </div>
      {step === "failed" && (
        <Notice variant="error" role="alert">
          <p className="font-semibold">Friday’s hours aren’t saved</p>
          <p>We couldn’t reach the café’s server. Your changes are still here, so save again.</p>
        </Notice>
      )}
      <Button type="submit" disabled={saving} focusableWhenDisabled className="justify-self-start">
        {saving && <Spinner aria-hidden="true" />}
        {saving ? "Saving…" : "Save hours"}
      </Button>
    </form>
  );
}
