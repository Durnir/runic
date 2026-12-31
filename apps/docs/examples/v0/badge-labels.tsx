"use client";

import { Badge } from "@durnir/rushui";

const tags = ["Bicycles", "Pets", "Step-free"];

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="grid gap-2">
        <span className="font-medium">Bergen to Oslo, 08:25</span>
        <div className="flex flex-wrap gap-2">
          <Badge>Express</Badge>
          <Badge variant="secondary">Quiet carriage</Badge>
          <Badge variant="outline">Direct</Badge>
          <Badge variant="ghost">Summer only</Badge>
        </div>
      </div>
      <nav aria-label="Filter by facility" className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="link" render={<a href={`?facility=${tag.toLowerCase()}`} />}>
            {tag}
          </Badge>
        ))}
      </nav>
    </div>
  );
}
