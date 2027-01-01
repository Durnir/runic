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
  { label: "Staff", href: "#staff" },
  { label: "Schedules", href: "#schedules" },
  { label: "Mill Lane, week of 4 January", href: "#week" },
  { label: "Friday", href: "#friday" },
];

export default function Example() {
  return (
    <div className="w-full max-w-60">
      <Breadcrumb aria-label="Shift">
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
            <BreadcrumbPage>Priya Nair, tables from 10:15</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
