"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@durnir/rushui";
import { Fragment } from "react";

const levels = [
  { label: "Trains", href: "#trains" },
  { label: "Bergen Line", href: "#bergen-line" },
  { label: "Bergen to Oslo, Saturday 07:15", href: "#bergen-oslo" },
  { label: "Carriage 4", href: "#carriage-4" },
];

export default function Example() {
  return (
    <div className="w-full max-w-60">
      <Breadcrumb aria-label="Seat booking">
        <BreadcrumbList>
          {levels.map((level) => (
            <Fragment key={level.href}>
              <BreadcrumbItem>
                <BreadcrumbLink href={level.href}>{level.label}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>Seat 14A, window, quiet zone</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
