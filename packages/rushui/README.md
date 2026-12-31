# @durnir/rushui

React 19 components built on Base UI and styled with Tailwind CSS v4.

```css
@import "tailwindcss";
@import "@durnir/rushui/styles.css";
```

```tsx
import { Button } from "@durnir/rushui";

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
import { Checkbox, Label } from "@durnir/rushui";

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

The default palette pairs ink actions with blue links on pale grey-green surfaces. Dark mode uses blue-black surfaces and pale blue accents. Choose an accent independently of the primary button fill on the root element.

```html
<html data-rush-accent="moss" data-rush-buttons="accent">
```

- `data-rush-accent` accepts `blue`, `brick`, `moss`, `teal`, `plum`, `latte` and `graphite`.
- `data-rush-buttons` accepts `ink` or `accent`.
- `data-rush-corners` accepts `sharp`, `rounded` or `pill`. The default is `sharp`.
- Add the `dark` class on the root to switch the whole palette.
- The stylesheet includes Familjen Grotesk and Commit Mono. Set `--rush-font` and `--rush-mono` to use your own fonts; browsers then never download RushUI's font files.

RushUI marks state with a single stroke. Surfaces are flat, with hairlines. Pressed toggles and toggle group items, the current page, the selected segmented tab and checked menu segments show one short accent stroke, which moves to the leading edge in vertical lists, on the selected option in Select and Combobox, on checked menu items and on a selected table row. Lists and menus use the stroke instead of a check, whether one or many items can be on. Progress is one accent stroke drawn along a hairline. Off states show none. Icons inside RushUI components come from Tabler Icons and use square ends and sharp joins, and group labels use small mono capitals. Checked radios etch their ring with one accent stroke and grow an accent dot that travels between radios as a short stroke, and checkboxes draw an angular check. Destructive actions and errors use Brick red and never rely on colour alone.

Keyboard focus draws a 2px ink ring inside the control's edge, and fields light their border in the accent. High contrast and forced colours use solid outlines. Checks draw, strokes grow and indicators glide the same way for pointer and keyboard activation. Reduced motion makes every change instant.

`--rush-radius` rounds surfaces and fields, and `--rush-button-radius` rounds buttons and other controls. To use your own accent and radii, set them after the RushUI import.

```css
:root {
  --rush-signal-light: #3f4a8c;
  --rush-signal-dark: #b4bdec;
  --rush-radius: 0.75rem;
  --rush-button-radius: 0.5rem;
}
```
