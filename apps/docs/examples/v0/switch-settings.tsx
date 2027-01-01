"use client";

import { Card, CardSection, Label, Switch } from "@durnir/rushui";

const settings = [
  {
    name: "orders",
    label: "New orders",
    hint: "When someone orders ahead online.",
    on: true,
  },
  {
    name: "quiet",
    label: "Quiet hours",
    hint: "Hold alerts between 22:00 and 06:00.",
    on: false,
  },
  {
    name: "sms",
    label: "Text messages",
    hint: "Add a mobile number to your account first.",
    on: false,
    disabled: true,
  },
];

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <p id="alert-settings" className="text-sm font-semibold text-rush-secondary">
        Café alerts
      </p>
      {/* Each setting is a section, so the card needs no lines between them. */}
      <Card role="group" aria-labelledby="alert-settings">
        {settings.map((setting) => (
          <CardSection key={setting.name} className="grid gap-1 py-3">
            <Label className="justify-between gap-4">
              {setting.label}
              <Switch
                name={setting.name}
                defaultChecked={setting.on}
                disabled={setting.disabled}
                aria-describedby={`alert-${setting.name}-hint`}
              />
            </Label>
            <p id={`alert-${setting.name}-hint`} className="text-sm text-rush-secondary">
              {setting.hint}
            </p>
          </CardSection>
        ))}
      </Card>
    </div>
  );
}
