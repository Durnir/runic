# @durnir/rushui

React 19 components built on Base UI and styled with Tailwind CSS v4.

```css
@import "tailwindcss";
@import "@durnir/rushui/styles.css";
```

```tsx
import { Button } from "@durnir/rushui";

export function AddShift() {
  return <Button type="submit">Add shift</Button>;
}
```

## Components

- **Forms:** Button, Checkbox, Combobox, Field, Input, Label, RadioGroup, Select, Slider, Switch, Textarea, Toggle and ToggleGroup.
- **Navigation:** Accordion, Breadcrumb, Collapsible, Pagination and Tabs.
- **Overlays:** AlertDialog, Dialog, DropdownMenu, Popover, Sheet and Tooltip.
- **Display:** Avatar, Badge, Card, Kbd, Notice, Progress, Separator, Skeleton, Spinner, Table and Toast.
- **Rosters and schedules:** Checklist, DateStrip, DayLedger, SegmentedMeter, SlotGrid and TallyStrip. They need no client JavaScript and render as server components.

Compound components use named exports. Import the parts you need from the package root.

```tsx
import { Checkbox, Label } from "@durnir/rushui";

export function OrderAlerts() {
  return (
    <Label>
      <Checkbox name="ready" defaultChecked />
      Text me when my order is ready
    </Label>
  );
}
```

Several primitives are adapted from [shadcn/ui’s Base UI components](https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/bases/base/ui). See NOTICE for the MIT license.

## Appearance

A theme is two colours: an ink for text, dark tiles and greys, and a lead for the tile that holds a control's action, value or state. Choose one on the root element.

```html
<html data-rush-theme="ice" data-rush-corners="rounded">
```

- `data-rush-theme` accepts `pine` (the default), `pine-deep`, `pine-bright`, `ice`, `ice-pale` and `ice-clear`.
- `data-rush-corners` accepts `sharp` (the default), `rounded` or `pill`.
- Add the `dark` class on the root to switch the whole palette.
- The stylesheet includes Archivo and Commit Mono. Set `--rush-font` and `--rush-mono` to use your own fonts; browsers then never download RushUI's font files.

For your own colours, name a theme and set the two values after the RushUI import. RushUI mixes the rest, including the dark mode lead.

```css
[data-rush-theme="marmalade"] {
  --rush-theme-ink: #1c1c1f;
  --rush-theme-lead: #ff7a1a;
}
```

The mixed colours use CSS relative colour syntax, which needs Chrome 125, Safari 18 or Firefox 128 and later.

Controls are flat tiles with a 3px gap. Buttons, fields, checkboxes, radios, switches and tabs fill a lead tile to show an action or a state, and the fill slides between radios, tabs and switch positions. Selected controls also carry an ink mark, so state never rests on colour alone. Errors come with an icon and a message.

Keyboard focus draws a 3px ink outline around a control and inside the edge of a field. High contrast and forced colours use solid outlines. Reduced motion makes every change instant.

`--rush-radius` rounds surfaces and fields, `--rush-button-radius` rounds buttons, tabs and avatars, and `--rush-gap` sets the space between tiles.
