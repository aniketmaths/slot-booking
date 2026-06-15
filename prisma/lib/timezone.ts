import { formatInTimeZone } from "date-fns-tz";

export function formatSlotTime(date: Date, tz: string) {
  return formatInTimeZone(date, tz, "yyyy-MM-dd HH:mm");
}
