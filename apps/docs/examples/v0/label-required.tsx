"use client";

import { Input, Label } from "@durnir/runic";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor="contact-email">
          Email <span className="font-normal text-runic-secondary">(required)</span>
        </Label>
        <Input id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="contact-mobile">
          Mobile number <span className="font-normal text-runic-secondary">(optional)</span>
        </Label>
        <Input id="contact-mobile" name="mobile" type="tel" autoComplete="tel" />
      </div>
    </div>
  );
}
