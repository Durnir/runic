"use client";

import { IconChevronLeft, IconChevronRight, IconDots } from "@tabler/icons-react";
import type * as React from "react";

import { buttonVariants } from "../../button-variants.js";
import { cn } from "../../classes.js";
import type { ButtonProps } from "./button.js";
import { TILE_MARK, useMergedRef, useStrokeGlide } from "./glide.js";
import { TileMark } from "./marks.js";

const PAGE_LINKS = '[data-slot="pagination-link"]';

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ref, ...props }: React.ComponentProps<"ul">) {
  const glide = useMergedRef(ref, useStrokeGlide(PAGE_LINKS, { mark: TILE_MARK }));
  return (
    <ul
      ref={glide}
      data-slot="pagination-content"
      className={cn(
        "isolate flex flex-wrap items-center justify-center gap-(--rush-gap)",
        className,
      )}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
  /** Marks the current page: sets `aria-current="page"` and fills its tile with the lead. */
  isActive?: boolean;
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">;

function PaginationLink({
  className,
  isActive,
  size = "icon-sm",
  children,
  ...props
}: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      data-size={size ?? "icon-sm"}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "rush-control rush-tile relative",
        buttonVariants({ size, variant: "secondary" }),
        "font-semibold hover:bg-rush-hover aria-[current=page]:text-rush-on-lead aria-disabled:pointer-events-none aria-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <TileMark />
      <span className="rush-tile-label">{children}</span>
    </a>
  );
}

function PaginationPrevious({
  className,
  text = "Previous",
  ...props
}: React.ComponentProps<typeof PaginationLink> & {
  /** The link text: shown beside the chevron from the `sm` breakpoint up, and read by screen readers below it. */
  text?: string;
}) {
  return (
    <PaginationLink
      size="sm"
      className={cn("max-sm:size-9 max-sm:p-0 pointer-coarse:max-sm:size-11", className)}
      {...props}
    >
      <IconChevronLeft aria-hidden="true" className="rtl:rotate-180" />
      <span className="max-sm:sr-only">{text}</span>
    </PaginationLink>
  );
}

function PaginationNext({
  className,
  text = "Next",
  ...props
}: React.ComponentProps<typeof PaginationLink> & {
  /** The link text: shown beside the chevron from the `sm` breakpoint up, and read by screen readers below it. */
  text?: string;
}) {
  return (
    <PaginationLink
      size="sm"
      className={cn("max-sm:size-9 max-sm:p-0 pointer-coarse:max-sm:size-11", className)}
      {...props}
    >
      <span className="max-sm:sr-only">{text}</span>
      <IconChevronRight aria-hidden="true" className="rtl:rotate-180" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center text-rush-secondary", className)}
      {...props}
    >
      <IconDots aria-hidden="true" className="size-4" />
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
