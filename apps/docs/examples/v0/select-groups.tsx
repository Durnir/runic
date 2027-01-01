"use client";

import {
  Field,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@durnir/rushui";
import { Fragment } from "react";

const menu = [
  {
    value: "Drinks",
    items: [
      { value: "flat-white", label: "Flat white" },
      { value: "oat-latte", label: "Oat latte" },
      { value: "earl-grey", label: "Earl Grey" },
    ],
  },
  {
    value: "Food",
    items: [
      { value: "almond-croissant", label: "Almond croissant" },
      { value: "cheese-scone", label: "Cheese scone" },
      { value: "soup", label: "Soup of the day" },
    ],
  },
];

export default function Example() {
  return (
    <Field label="Menu item" className="w-full max-w-xs">
      <Select items={menu} defaultValue="oat-latte" name="item">
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {menu.map((group, index) => (
            <Fragment key={group.value}>
              {index > 0 && <SelectSeparator />}
              <SelectGroup>
                <SelectLabel>{group.value}</SelectLabel>
                {group.items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </Fragment>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
