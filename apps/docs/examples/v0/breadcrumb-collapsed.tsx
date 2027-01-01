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
  { label: "Menus", href: "#menus" },
  { label: "Winter lunch", href: "#winter-lunch" },
];

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  const firstHidden = useRef<HTMLAnchorElement>(null);
  // The button disappears when the levels show, so move focus to the first of them.
  useEffect(() => {
    if (expanded) firstHidden.current?.focus();
  }, [expanded]);
  return (
    <Breadcrumb aria-label="Menu item">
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
          <BreadcrumbLink href="#soups">Soups</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Leek and potato soup</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
