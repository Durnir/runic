"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [archived, setArchived] = useState(false);
  return archived ? (
    <Button variant="secondary" onClick={() => setArchived(false)}>
      Restore route
    </Button>
  ) : (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Archive route
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive this route?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes Bergen to Oslo from your saved routes. You can restore it later.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => setArchived(true)}>
            Archive
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
