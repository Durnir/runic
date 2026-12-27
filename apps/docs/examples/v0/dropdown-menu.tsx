"use client";

import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@durnir/runic";
import { useState } from "react";

export default function Example() {
  const [rail, setRail] = useState(true);
  const [ferry, setFerry] = useState(false);
  const [style, setStyle] = useState("Terrain");
  return (
    <div className="grid justify-items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Map layers</DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Transport</DropdownMenuLabel>
            <DropdownMenuCheckboxItem checked={rail} onCheckedChange={setRail}>
              Rail lines
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem checked={ferry} onCheckedChange={setFerry}>
              Ferry routes
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>Map style</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={style} onValueChange={setStyle}>
              {["Terrain", "Satellite", "Plain"].map((name) => (
                <DropdownMenuRadioItem key={name} value={name} closeOnClick={false}>
                  {name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <span role="status" className="text-sm text-runic-secondary">
        {Number(rail) + Number(ferry)} of 2 layers visible on the {style.toLowerCase()} map
      </span>
    </div>
  );
}
