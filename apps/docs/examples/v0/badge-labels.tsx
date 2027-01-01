"use client";

import { Badge } from "@durnir/rushui";

const tags = ["Vegan", "Gluten-free", "Nut-free"];

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-2">
        <span className="font-medium">Leek and potato soup</span>
        <div className="flex flex-wrap gap-2">
          <Badge>Special</Badge>
          <Badge variant="secondary">With bread</Badge>
          <Badge variant="outline">Vegan</Badge>
          <Badge variant="ghost">Until 15:00</Badge>
        </div>
      </div>
      <nav aria-label="Filter by diet" className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="link" render={<a href={`?diet=${tag.toLowerCase()}`} />}>
            {tag}
          </Badge>
        ))}
      </nav>
    </div>
  );
}
