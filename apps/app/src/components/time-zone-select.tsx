import { SelectItem, SelectTrigger } from "@/components/ui/select";
import * as Picker from "@ui-sdk/react/select";
import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMemo } from "react";

const label = (zone: string) => zone.replaceAll("_", " ");

function offsetOf(zone: string) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      timeZoneName: "shortOffset",
    }).formatToParts(new Date());
    return (parts.find((part) => part.type === "timeZoneName")?.value ?? "").replace("GMT", "UTC");
  } catch {
    return "";
  }
}

/**
 * Searchable timezone picker: a select-style trigger whose popup holds a filter field and a short,
 * scrollable list. Offsets are a visual hint only, so option names stay the IANA zone.
 */
export function TimeZoneSelect({
  id,
  label: name,
  value,
  zones,
  onValueChange,
}: {
  id?: string;
  label: string;
  value: string;
  zones: readonly string[];
  onValueChange: (zone: string) => void;
}) {
  const offsets = useMemo(() => new Map(zones.map((zone) => [zone, offsetOf(zone)])), [zones]);
  return (
    <Picker.Select<string>
      modal={false}
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onValueChange(next);
      }}
    >
      <SelectTrigger id={id} aria-label={name} className="w-full min-w-0">
        <span className="truncate">{label(value)}</span>
      </SelectTrigger>
      <Picker.SelectContent
        align="start"
        sideOffset={4}
        alignItemWithTrigger={false}
        data-slot="select-content"
        className="z-50 time-zone-popup w-(--anchor-width) min-w-64 text-popover-foreground data-closed:animate-out data-closed:fade-out-0"
      >
        <div className="time-zone-search">
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} aria-hidden="true" />
          <Picker.SelectInput placeholder="Search timezones" aria-label="Search timezones" />
        </div>
        <Picker.SelectEmpty className="time-zone-empty">No matching timezone</Picker.SelectEmpty>
        <Picker.SelectList className="time-zone-list">
          {zones.map((zone) => (
            <SelectItem key={zone} value={zone} label={label(zone)} className="py-2">
              <span className="truncate">{label(zone)}</span>
              <span className="time-zone-offset" aria-hidden="true">
                {offsets.get(zone)}
              </span>
            </SelectItem>
          ))}
        </Picker.SelectList>
      </Picker.SelectContent>
    </Picker.Select>
  );
}
