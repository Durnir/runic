"use client";

import { Button, Notice } from "@durnir/rushui";

export default function Example() {
  return (
    <Notice
      variant="empty"
      className="w-full max-w-sm"
      action={
        <Button size="sm" variant="secondary">
          Browse timetables
        </Button>
      }
    >
      <p className="font-medium text-rush-ink">No saved routes yet</p>
      <p>Save a route from any timetable to find it here.</p>
    </Notice>
  );
}
