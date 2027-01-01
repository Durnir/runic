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
      Restore menu
    </Button>
  ) : (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Archive menu
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive this menu?</AlertDialogTitle>
          <AlertDialogDescription>
            This takes the winter menu off your website. You can restore it later.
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
