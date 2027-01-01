import Link from "next/link";
import type { ComponentProps } from "react";

/** Selects the fill that slides between page links, for `useStrokeGlide`. */
export const LINK_MARK = ".rush-tile-mark";

/**
 * A page link in the docs navigation, drawn like the library's page links: a
 * tile that fills with the lead on the current page.
 */
export function PageLink({ children, ...props }: Omit<ComponentProps<typeof Link>, "className">) {
  return (
    <Link className="rush-control rush-tile" {...props}>
      <span className="rush-tile-mark" aria-hidden="true" />
      <span className="rush-tile-label">{children}</span>
    </Link>
  );
}
