import { Button, Field, Input, Notice, OpenSlot, Slot, SlotGrid, SlotGroup } from "@durnir/rushui";
import { IconArmchair, IconCoffee, IconToolsKitchen2 } from "@tabler/icons-react";
import { Side } from "./language";

/*
 * Do and don't pairs for the Patterns pages. Like the specimens on the Design
 * language page, they are inert and hidden from assistive technology, and each
 * caption says in words what its side shows.
 */

export function ErrorPair() {
  return (
    <div className="pair">
      <Side kind="dont" text="“Invalid value” says that something is wrong, but not what to do.">
        <Field label="Start time" error="Invalid value" className="w-full max-w-56">
          <Input defaultValue="7:3" />
        </Field>
      </Side>
      <Side kind="do" text="“Enter a time like 07:30” says how to fix it, and shows the format.">
        <Field label="Start time" error="Enter a time like 07:30." className="w-full max-w-56">
          <Input defaultValue="7:3" />
        </Field>
      </Side>
    </div>
  );
}

export function SubmitPair() {
  return (
    <div className="pair">
      <Side
        kind="dont"
        text="A button that stays off until the form is right. Nothing says what is missing."
      >
        <div className="grid w-full max-w-56 justify-items-start gap-3">
          <Field label="Name" className="w-full">
            <Input />
          </Field>
          <Button disabled>Book table</Button>
        </div>
      </Side>
      <Side kind="do" text="A button that always works. Pressing it points out what is missing.">
        <div className="grid w-full max-w-56 justify-items-start gap-3">
          <Field label="Name" error="Enter the name for the booking." className="w-full">
            <Input />
          </Field>
          <Button>Book table</Button>
        </div>
      </Side>
    </div>
  );
}

export function EmptyPair() {
  return (
    <div className="pair">
      <Side kind="dont" text="“No data” could mean an empty list, a strict filter or a fault.">
        <Notice variant="empty" className="w-full max-w-72">
          <p>No data</p>
        </Notice>
      </Side>
      <Side kind="do" text="The reason the list is empty, and a button that fixes it.">
        <Notice
          variant="empty"
          className="w-full max-w-72"
          action={
            <Button size="sm" variant="secondary">
              Clear filters
            </Button>
          }
        >
          <p className="font-semibold">No requests match</p>
          <p>Try another name, or look at every station.</p>
        </Notice>
      </Side>
    </div>
  );
}

const bar = "light-dark(#026e85, #3fc7eb)";
const kitchen = "light-dark(#845c2f, #c69b6d)";
const tables = "light-dark(#5a57b8, #8788ee)";

export function OpenPlacePair() {
  const jonas = (
    <Slot
      accent={kitchen}
      media={<IconToolsKitchen2 />}
      title="Jonas Okafor"
      subtitle="07:00 to 15:00"
    />
  );
  return (
    <div className="pair">
      <Side kind="dont" text="The open shift is left out, so the evening looks covered.">
        <SlotGrid className="w-full max-w-56">
          <SlotGroup label="Kitchen">{jonas}</SlotGroup>
        </SlotGrid>
      </Side>
      <Side kind="do" text="The open shift keeps its place and its time, and the count says 1/2.">
        <SlotGrid className="w-full max-w-56">
          <SlotGroup label="Kitchen" count="1/2">
            {jonas}
            <OpenSlot>Open, 14:00 to 20:30</OpenSlot>
          </SlotGroup>
        </SlotGrid>
      </Side>
    </div>
  );
}

const people = [
  { name: "Maja Lind", station: "Bar", color: bar, Icon: IconCoffee },
  { name: "Jonas Okafor", station: "Kitchen", color: kitchen, Icon: IconToolsKitchen2 },
  { name: "Priya Nair", station: "Tables", color: tables, Icon: IconArmchair },
];

export function StationPair() {
  return (
    <div className="pair">
      <Side kind="dont" text="Colour alone. Nobody can tell the stations apart without a key.">
        <SlotGrid className="w-full max-w-56">
          <SlotGroup label="Opening">
            {people.map(({ name, color }) => (
              <Slot key={name} accent={color} title={name} />
            ))}
          </SlotGroup>
        </SlotGrid>
      </Side>
      <Side kind="do" text="Colour, an icon and the station’s name.">
        <SlotGrid className="w-full max-w-56">
          <SlotGroup label="Opening">
            {people.map(({ name, station, color, Icon }) => (
              <Slot key={name} accent={color} media={<Icon />} title={name} subtitle={station} />
            ))}
          </SlotGroup>
        </SlotGrid>
      </Side>
    </div>
  );
}
