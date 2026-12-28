import { SegmentedMeter } from "@durnir/runic";

const tank = "light-dark(#845c2f, #c69b6d)";
const healer = "light-dark(#a14170, #f48cba)";
const ranged = "light-dark(#026e85, #3fc7eb)";
const melee = "light-dark(#5a57b8, #8788ee)";

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-5 text-sm">
      <div className="grid gap-1.5">
        <span>Evening raid</span>
        <SegmentedMeter
          total={20}
          showCount
          segments={[
            { value: 2, color: tank, label: "tanks" },
            { value: 3, color: healer, label: "healers" },
            { value: 3, color: ranged, label: "ranged" },
            { value: 2, color: melee, label: "melee" },
          ]}
        />
      </div>
      <div className="grid gap-1.5">
        <span>Dungeon run</span>
        <SegmentedMeter
          total={5}
          showCount
          segments={[
            { value: 1, color: tank, label: "tank" },
            { value: 1, color: healer, label: "healer" },
            { value: 2, color: ranged, label: "ranged" },
          ]}
        />
      </div>
      <div className="grid gap-1.5">
        <span>Weekend raid, 40 places</span>
        <SegmentedMeter
          total={40}
          showCount
          segments={[
            { value: 4, color: tank, label: "tanks" },
            { value: 9, color: healer, label: "healers" },
            { value: 10, color: ranged, label: "ranged" },
            { value: 8, color: melee, label: "melee" },
          ]}
        />
      </div>
      <div className="grid gap-1.5">
        <span>The same 40 in a narrow column draws proportional runs</span>
        <SegmentedMeter
          className="max-w-28"
          total={40}
          showCount
          segments={[
            { value: 4, color: tank, label: "tanks" },
            { value: 9, color: healer, label: "healers" },
            { value: 10, color: ranged, label: "ranged" },
            { value: 8, color: melee, label: "melee" },
          ]}
        />
      </div>
      <div className="grid gap-1.5">
        <span>
          Cancelled <span className="text-runic-secondary">(disabled)</span>
        </span>
        <SegmentedMeter
          total={10}
          showCount
          disabled
          label="Cancelled with 6 of 10 signed up"
          segments={[
            { value: 2, color: tank, label: "tanks" },
            { value: 4, color: ranged, label: "ranged" },
          ]}
        />
      </div>
    </div>
  );
}
