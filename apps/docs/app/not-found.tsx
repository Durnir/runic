import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import { Shell } from "@/components/shell";
import { current, isVersion, versions } from "@/lib/docs";
import { listPages } from "@/lib/pages";

export const metadata = { title: "Page not found · RushUI" };

/** 404 on a grid of blocks. The last block of the nought is missing. */
const digits = [
  ["#.#", "#.#", "###", "..#", "..#"],
  ["###", "#.#", "#.#", "#.#", "##o"],
  ["#.#", "#.#", "###", "..#", "..#"],
];

export default function NotFound() {
  if (!isVersion(current)) return null;
  return (
    <div className="frame">
      <Shell
        pages={listPages(current)}
        url=""
        versions={Object.keys(versions)}
        current={current}
        version={current}
      />
      <main id="content">
        <div className="document missing">
          <div className="missing-number" aria-hidden="true">
            {digits.map((rows, digit) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: a fixed drawing
              <div key={digit}>
                {rows
                  .join("")
                  .split("")
                  .map((block, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: a fixed drawing
                    <i key={i} data-block={block} />
                  ))}
              </div>
            ))}
          </div>
          <div className="page-heading">
            <h1>Page not found</h1>
            <p>
              No page in the docs has this address. Check it for a typo, or use Search to find the
              page by name.
            </p>
          </div>
          <div className="steps">
            <Link className="rush-control" href={`/docs/${current}`}>
              <span>Go to the introduction</span>
              <span aria-hidden="true">
                <IconArrowRight />
              </span>
            </Link>
            <Link className="rush-control" href={`/docs/${current}/components/button`}>
              Browse components
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
