// Bookings are stored in localStorage in this standalone build.
// Shape is deliberately identical to the Supabase table the site will move to:
//   bookings (id, customer_name, phone, barber, service, date, time, created_at)

export type Booking = {
  id: string;
  customer_name: string;
  phone: string;
  barber: string; // barber id
  service: string; // service id
  date: string; // YYYY-MM-DD
  time: string; // e.g. "11:00 AM"
  created_at: string; // ISO timestamp
};

const KEY = "fadehouse_bookings_v1";

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBookings(list: Booking[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(list));
}

export function isSlotTaken(
  list: Booking[],
  barberId: string,
  date: string,
  time: string
): boolean {
  return list.some(
    (b) => b.barber === barberId && b.date === date && b.time === time
  );
}

export function addBooking(
  list: Booking[],
  input: Omit<Booking, "id" | "created_at">
): { ok: true; booking: Booking } | { ok: false; reason: string } {
  if (isSlotTaken(list, input.barber, input.date, input.time)) {
    return { ok: false, reason: "That slot is already booked for this barber. Please pick another time." };
  }
  const booking: Booking = {
    ...input,
    id: `fh-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`,
    created_at: new Date().toISOString(),
  };
  saveBookings([...list, booking]);
  return { ok: true, booking };
}

export function cancelBooking(list: Booking[], id: string): Booking[] {
  const next = list.filter((b) => b.id !== id);
  saveBookings(next);
  return next;
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function nextDays(n: number): string[] {
  const out: string[] = [];
  const d = new Date();
  for (let i = 0; i < n; i++) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    out.push(`${y}-${m}-${day}`);
    d.setDate(d.getDate() + 1);
  }
  return out;
}
