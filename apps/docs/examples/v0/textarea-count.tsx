"use client";

import { Label, Textarea } from "@durnir/rushui";
import { useState } from "react";

const limit = 200;

export default function Example() {
  const [requests, setRequests] = useState("");
  const left = limit - requests.length;
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="crew-requests">Requests for the crew</Label>
      <Textarea
        id="crew-requests"
        name="requests"
        rows={3}
        maxLength={limit}
        value={requests}
        onChange={(event) => setRequests(event.target.value)}
        aria-describedby="crew-requests-hint crew-requests-count"
      />
      <p id="crew-requests-hint" className="text-sm text-rush-secondary">
        A wheelchair, a guide dog or anything else we should prepare for.
      </p>
      <p
        id="crew-requests-count"
        className="font-rush-mono text-xs text-rush-secondary tabular-nums"
      >
        {left === 1 ? "1 character left" : `${left} characters left`}
      </p>
    </div>
  );
}
