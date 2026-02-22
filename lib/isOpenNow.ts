import type { Bar } from "../components/BarCard";

type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

// Supports "17-02", "17:00-02:00", "17.00-02.00"
function parseRange(range: string): { startMin: number; endMin: number } | null {
  const raw = range.trim().toLowerCase();
  const normalizedDash = raw.replace(/[–—]/g, "-"); // normalize en/em dash to hyphen
  if (!raw || raw === "closed" || raw === "lukket") return null;

  const normalized = normalizedDash.replace(/\./g, ":");
  const parts = normalized.split("-").map((p) => p.trim());
  if (parts.length !== 2) return null;

  const startMin = parseTimeToMinutes(parts[0]);
  const endMin = parseTimeToMinutes(parts[1]);
  if (startMin == null || endMin == null) return null;

  return { startMin, endMin };
}

function parseTimeToMinutes(t: string): number | null {
  // "17" => 17:00
  if (/^\d{1,2}$/.test(t)) {
    const h = Number(t);
    if (h < 0 || h > 23) return null;
    return h * 60;
  }

  // "17:00"
  if (/^\d{1,2}:\d{2}$/.test(t)) {
    const [hh, mm] = t.split(":");
    const h = Number(hh);
    const m = Number(mm);
    if (h < 0 || h > 23) return null;
    if (m < 0 || m > 59) return null;
    return h * 60 + m;
  }

  return null;
}

function getCopenhagenNow(): Date {
  // Create a Date object representing "now" in Europe/Copenhagen
  // This avoids relying on the user's local timezone.
  const now = new Date();
  const dtf = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Copenhagen",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = Object.fromEntries(dtf.formatToParts(now).map((p) => [p.type, p.value]));
  const iso = `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`;
  return new Date(iso);
}

function dayKeyFromCopenhagenDate(d: Date): DayKey {
  // JS: 0=Sun ... 6=Sat
  const jsDay = d.getDay();
  switch (jsDay) {
    case 0:
      return "sunday";
    case 1:
      return "monday";
    case 2:
      return "tuesday";
    case 3:
      return "wednesday";
    case 4:
      return "thursday";
    case 5:
      return "friday";
    case 6:
      return "saturday";
    default:
      return "monday";
  }
}

export function isBarOpenNow(bar: Pick<Bar, "hours">): boolean {
  const nowCph = getCopenhagenNow();
  const dayKey = dayKeyFromCopenhagenDate(nowCph);

  const minsNow = nowCph.getHours() * 60 + nowCph.getMinutes();
  const todays = parseRange(bar.hours[dayKey]);

  // If today's range doesn't exist, it still might be open after midnight
  // from yesterday (e.g. Fri 18-02 => Sat 01:00 should be open).
  if (todays) {
    const { startMin, endMin } = todays;
    if (endMin > startMin) {
      // normal same-day range
      if (minsNow >= startMin && minsNow < endMin) return true;
    } else {
      // crosses midnight (e.g. 18:00-02:00)
      if (minsNow >= startMin || minsNow < endMin) return true;
    }
  }

  // Check yesterday cross-midnight spillover
  const yesterdayKey: DayKey =
    dayKey === "monday"
      ? "sunday"
      : dayKey === "tuesday"
      ? "monday"
      : dayKey === "wednesday"
      ? "tuesday"
      : dayKey === "thursday"
      ? "wednesday"
      : dayKey === "friday"
      ? "thursday"
      : dayKey === "saturday"
      ? "friday"
      : "saturday";

  const yest = parseRange(bar.hours[yesterdayKey]);
  if (yest) {
    const { startMin, endMin } = yest;
    // Only matters if it crosses midnight
    if (endMin <= startMin) {
      if (minsNow < endMin) return true;
    }
  }

  return false;
}
