"use client";

import { Field, Textarea } from "@durnir/rushui";
import { useState } from "react";

const limit = 200;

export default function Example() {
  const [requests, setRequests] = useState("");
  const left = limit - requests.length;
  return (
    <Field
      label="Requests for the crew"
      lead={<span aria-hidden="true">{left}</span>}
      description={
        <>
          A wheelchair, a guide dog or anything else we should prepare for.{" "}
          {left === 1 ? "1 character left." : `${left} characters left.`}
        </>
      }
      className="w-full max-w-xs"
    >
      <Textarea
        name="requests"
        rows={3}
        maxLength={limit}
        value={requests}
        onChange={(event) => setRequests(event.target.value)}
      />
    </Field>
  );
}
