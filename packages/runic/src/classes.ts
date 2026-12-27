import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ["runic", "runic-md", "runic-xl", "runic-button", "runic-sm"] } },
});

// Base UI also accepts a className callback. Resolve it against the current
// component state before merging consumer utilities with Runic defaults.
type Dynamic<S> = (state: S) => string | undefined;
export function cn(...values: ClassValue[]): string;
export function cn<S>(...values: (ClassValue | Dynamic<S>)[]): string | Dynamic<S>;
export function cn<S>(...values: (ClassValue | Dynamic<S>)[]): string | Dynamic<S> {
  if (values.some((value) => typeof value === "function")) {
    return (state) =>
      twMerge(clsx(values.map((value) => (typeof value === "function" ? value(state) : value))));
  }
  return twMerge(clsx(values));
}
