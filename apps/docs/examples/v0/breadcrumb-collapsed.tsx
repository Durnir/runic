"use client";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
} from "@durnir/rushui";
import { Fragment, useEffect, useRef, useState } from "react";

const middle = [
  { label: "Timetables", href: "#timetables" },
  { label: "Stockholm archipelago", href: "#archipelago" },
];

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  const firstHidden = useRef<HTMLAnchorElement>(null);
  // The button disappears when the levels show, so move focus to the first of them.
  useEffect(() => {
    if (expanded) firstHidden.current?.focus();
  }, [expanded]);
  return (
    <Breadcrumb aria-label="Ferry timetable">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {expanded ? (
          middle.map((level, index) => (
            <Fragment key={level.href}>
              <BreadcrumbItem>
                <BreadcrumbLink ref={index === 0 ? firstHidden : undefined} href={level.href}>
                  {level.label}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ))
        ) : (
          <>
            <BreadcrumbItem>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Show ${middle.length} hidden levels`}
                onClick={() => setExpanded(true)}
              >
                <BreadcrumbEllipsis />
              </Button>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbLink href="#vaxholm-line">Vaxholm line</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Strömkajen departures</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
