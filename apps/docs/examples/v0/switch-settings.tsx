"use client";

import { Label, Switch } from "@durnir/runic";

const settings = [
  {
    name: "delays",
    label: "Delay alerts",
    hint: "Platform changes and delays on your trips.",
    on: true,
  },
  {
    name: "quiet",
    label: "Quiet hours",
    hint: "Hold alerts between 22:00 and 07:00.",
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
      <p
        id="alert-settings"
        className="font-runic-mono text-[0.6875rem] font-medium tracking-[0.08em] text-runic-secondary uppercase"
      >
        Trip alerts
      </p>
      <ul
        aria-labelledby="alert-settings"
        className="divide-y divide-dashed divide-runic-border border-y border-dashed border-runic-border"
      >
        {settings.map((setting) => (
          <li key={setting.name} className="grid gap-1 py-3">
            <Label className="justify-between gap-4">
              {setting.label}
              <Switch
                name={setting.name}
                defaultChecked={setting.on}
                disabled={setting.disabled}
                aria-describedby={`alert-${setting.name}-hint`}
              />
            </Label>
            <p id={`alert-${setting.name}-hint`} className="text-sm text-runic-secondary">
              {setting.hint}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
