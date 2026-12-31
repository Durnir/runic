import { Checklist, ChecklistGroup, ChecklistItem } from "@durnir/rushui";

/** Three groups side by side when the checklist has room, two or one when it does not. */
export default function Example() {
  return (
    <Checklist
      columns={3}
      className="w-full"
      legend={{ done: "On the roster", partial: "Only from waiting", missing: "Missing" }}
      legendLabel="What the marks mean"
      footer={
        <p className="text-xs text-rush-secondary">
          Still needed: a Hunter for Trueshot Aura, a Mage for curse removal.
        </p>
      }
    >
      <ChecklistGroup title="Auras and buffs" summary="3/4">
        <ChecklistItem state="done" detail="2">
          Fortitude
        </ChecklistItem>
        <ChecklistItem state="done" detail="1">
          Arcane Intellect
        </ChecklistItem>
        <ChecklistItem state="done" detail="3">
          Battle Shout
        </ChecklistItem>
        <ChecklistItem state="missing" detail="Hunter">
          Trueshot Aura
        </ChecklistItem>
      </ChecklistGroup>
      <ChecklistGroup title="Cures and utility" summary="1/3">
        <ChecklistItem state="done" detail="1">
          Battle resurrection
        </ChecklistItem>
        <ChecklistItem state="partial" detail="waiting">
          Curse removal
        </ChecklistItem>
        <ChecklistItem state="partial" detail="waiting">
          Poison cure
        </ChecklistItem>
      </ChecklistGroup>
      <ChecklistGroup title="Roles" summary="3/3">
        <ChecklistItem state="done" detail="2">
          Tanks
        </ChecklistItem>
        <ChecklistItem state="done" detail="3">
          Healers
        </ChecklistItem>
        <ChecklistItem state="done" detail="5">
          Damage
        </ChecklistItem>
      </ChecklistGroup>
    </Checklist>
  );
}
