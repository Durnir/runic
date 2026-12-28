# @durnir/runic

React 19 components built on Base UI and styled with Tailwind CSS v4.

```css
@import "tailwindcss";
@import "@durnir/runic/styles.css";
```

```tsx
import { Button } from "@durnir/runic";

export function Save() {
  return <Button type="submit">Save changes</Button>;
}
```

## Components

- **Forms** — Button, Checkbox, Combobox, Input, Label, RadioGroup, Select, Slider, Switch, Textarea, Toggle and ToggleGroup.
- **Navigation** — Accordion, Breadcrumb, Collapsible, Pagination and Tabs.
- **Overlays** — AlertDialog, Dialog, DropdownMenu, Popover, Sheet and Tooltip.
- **Display** — Avatar, Badge, Card, Kbd, Notice, Progress, Separator, Skeleton, Spinner and Table.
- **Rosters and schedules** — Checklist, DateStrip, DayLedger, SegmentedMeter, SlotGrid and TallyStrip. They need no client JavaScript and render as server components.

Compound components use named exports. Import the parts you need from the package root.

```tsx
import { Checkbox, Label } from "@durnir/runic";

export function Preferences() {
  return (
    <Label>
      <Checkbox name="updates" defaultChecked />
      Email updates
    </Label>
  );
}
```

Several primitives are adapted from [shadcn/ui’s Base UI components](https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/bases/base/ui). See NOTICE for the MIT license.

## Appearance

The default Fjord palette pairs ink actions with fjord blue links on birch surfaces. Dark mode uses polar-night surfaces and pale fjord accents. Choose an accent independently of the primary button fill on the root element.

```html
<html data-runic-accent="lichen" data-runic-buttons="accent">
```

- `data-runic-accent` accepts `fjord`, `falu`, `lichen`, `ice`, `plum`, `latte` and `graphite`.
- `data-runic-buttons` accepts `ink` or `accent`.
- `data-runic-corners` accepts `sharp`, `rounded` or `pill`. The default is `sharp`.
- Add the `dark` class on the root to switch the whole palette.
- The stylesheet includes Familjen Grotesk and Commit Mono. Set `--runic-font` and `--runic-mono` to use your own fonts; browsers then never download Runic's font files.

Runic marks state with a single stroke. Surfaces are flat, with hairlines. Pressed toggles and toggle group items, the current page, the selected segmented tab and checked menu segments show one short accent stroke, which moves to the leading edge in vertical lists, on the selected option in Select and Combobox, on checked menu items and on a selected table row. Lists and menus use the stroke instead of a check, whether one or many items can be on. Progress is one accent stroke drawn along a hairline. Off states show none. Icons inside Runic components come from Tabler Icons and use square ends and sharp joins, and group labels use small mono capitals. Checked radios etch their ring with one accent stroke and grow an accent dot that travels between radios as a short stroke, and checkboxes draw an angular check. Destructive actions and errors use Falu red and never rely on colour alone.

Keyboard focus draws a 2px ink ring inside the control's edge, and fields light their border in the accent. High contrast and forced colours use solid outlines. Checks draw, strokes grow and indicators glide the same way for pointer and keyboard activation. Reduced motion makes every change instant.

`--runic-radius` rounds surfaces and fields, and `--runic-button-radius` rounds buttons and other controls. To use your own accent and radii, set them after the Runic import.

```css
:root {
  --runic-signal-light: #3f4a8c;
  --runic-signal-dark: #b4bdec;
  --runic-radius: 0.75rem;
  --runic-button-radius: 0.5rem;
}
```
