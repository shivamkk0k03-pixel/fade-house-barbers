"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  BARBERS,
  SERVICES,
  TIME_SLOTS,
} from "@/data/catalog";
import {
  addBooking,
  cancelBooking,
  formatDate,
  isSlotTaken,
  loadBookings,
  nextDays,
  todayIso,
  type Booking,
} from "@/lib/bookings";

function XButton({ onClick, label = "Close" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/5 text-xl leading-none text-ink transition hover:bg-black/10"
    >
      ×
    </button>
  );
}

export function BookingModal({
  open,
  onClose,
  onChanged,
}: {
  open: boolean;
  onClose: () => void;
  onChanged: () => void;
}) {
  const [step, setStep] = useState(0);
  const [barberId, setBarberId] = useState<string | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [date, setDate] = useState<string>(todayIso());
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const days = useMemo(() => nextDays(7), []);

  useEffect(() => {
    if (open) {
      setBookings(loadBookings());
      setStep(0);
      setDone(null);
      setError("");
    }
  }, [open ]);

  if (!open) return null;

  const barber = BARBERS.find((b) => b.id === barberId);
  const service = SERVICES.find((s) => s.id === serviceId);

  const confirm = () => {
    if (!barberId || !serviceId || !time) return;
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    const res = addBooking(loadBookings(), {
      customer_name: name.trim(),
      phone: phone.trim(),
      barber: barberId,
      service: serviceId,
      date,
      time,
    });
    if (!res.ok) {
      setError(res.reason);
      return;
    }
    setBookings(loadBookings());
    setDone(res.booking);
    setStep(4);
    onChanged();
  };

  const reset = () => {
    setStep(0);
    setBarberId(null);
    setServiceId(null);
    setTime(null);
    setName("");
    setPhone("");
    setError("");
    setDone(null);
  };

  return (
    <div
      className="animate-fh-fade-in fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Book a reservation"
      onClick={onClose}
    >
      <div
        className="animate-fh-pop max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-paper p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <XButton onClick={onClose} />
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-goldtan">
            Fade House Barbers
          </p>
          <h3 className="mt-1 font-slab text-3xl font-bold uppercase leading-none text-ink">
            Book a chair
          </h3>
          <p className="mt-2 font-serif text-sm text-ink/70">
            Pick your barber, your service and a time. A booked slot is gone for
            good — nobody can take it twice.
          </p>
        </div>

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 font-sans text-sm text-red-700">
            {error}
          </p>
        )}

        {step === 4 && done ? (
          <div className="mt-6">
            <div className="rounded-2xl bg-forest p-5 text-white">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-goldtanlight">
                You&apos;re booked in
              </p>
              <p className="mt-2 font-slab text-2xl font-bold uppercase">
                {service?.name} with {barber?.name}
              </p>
              <dl className="mt-4 space-y-1 font-sans text-sm">
                <div className="flex justify-between"><dt className="text-white/70">Name</dt><dd className="font-semibold">{done.customer_name}</dd></div>
                <div className="flex justify-between"><dt className="text-white/70">Date</dt><dd className="font-semibold">{formatDate(done.date)}</dd></div>
                <div className="flex justify-between"><dt className="text-white/70">Time</dt><dd className="font-semibold">{done.time}</dd></div>
                <div className="flex justify-between"><dt className="text-white/70">Price</dt><dd className="font-semibold">₹{service?.price} · pay at the shop</dd></div>
                <div className="flex justify-between"><dt className="text-white/70">Booking</dt><dd className="font-semibold">#{done.id}</dd></div>
              </dl>
            </div>
            <p className="mt-3 font-serif text-sm text-ink/70">
              Show this at the shop or wait for our confirmation call on {done.phone}.
              Running late? Call us and we will hold your chair for 10 minutes.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={reset}
                className="flex-1 rounded-full bg-forest px-5 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-forestdeep"
              >
                Book another
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full border border-ink/20 px-5 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-ink transition hover:bg-black/5"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Step 1 — barber */}
            <div className="mt-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink">
                1 · Pick your barber
              </p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {BARBERS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setBarberId(b.id);
                      setTime(null);
                      setStep(1);
                    }}
                    className={`overflow-hidden rounded-2xl border-2 bg-white text-left transition ${
                      barberId === b.id
                        ? "border-forest shadow-lg"
                        : "border-transparent shadow hover:shadow-md"
                    }`}
                  >
                    <span className="relative block h-24 w-full">
                      <Image src={b.img} alt={b.name} fill className="object-cover" sizes="160px" />
                    </span>
                    <span className="block p-2.5">
                      <span className="block font-slab text-base font-bold uppercase text-ink">{b.name}</span>
                      <span className="block font-sans text-[11px] font-medium uppercase tracking-wider text-goldtan">
                        {b.speciality}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 — service */}
            <div className="mt-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink">
                2 · Pick your service
              </p>
              <div className="mt-3 space-y-2">
                {SERVICES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setServiceId(s.id);
                      setStep(2);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border-2 bg-white px-4 py-3 text-left transition ${
                      serviceId === s.id ? "border-forest shadow" : "border-transparent shadow-sm hover:shadow"
                    }`}
                  >
                    <span>
                      <span className="block font-slab text-lg font-bold uppercase text-ink">{s.name}</span>
                      <span className="block font-serif text-xs text-ink/60">{s.blurb}</span>
                    </span>
                    <span className="text-right">
                      <span className="block font-sans text-base font-bold text-forest">₹{s.price}</span>
                      <span className="block font-sans text-[11px] text-ink/50">{s.minutes} min</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 — date & time */}
            <div className="mt-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink">
                3 · Pick a day &amp; time
              </p>
              <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {days.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDate(d);
                      setTime(null);
                    }}
                    className={`shrink-0 rounded-2xl px-3.5 py-2.5 text-center font-sans text-xs font-semibold transition ${
                      date === d
                        ? "bg-forest text-white"
                        : "bg-white text-ink shadow-sm hover:shadow"
                    }`}
                  >
                    {new Date(d + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short" })}
                    <span className="block text-sm font-bold">
                      {new Date(d + "T00:00:00").getDate()}
                    </span>
                    <span className="block text-[10px] uppercase opacity-70">
                      {new Date(d + "T00:00:00").toLocaleDateString("en-IN", { month: "short" })}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {TIME_SLOTS.map((t) => {
                  const taken = barberId ? isSlotTaken(bookings, barberId, date, t) : false;
                  const selected = time === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={taken || !barberId}
                      onClick={() => {
                        setTime(t);
                        setStep(3);
                      }}
                      className={`rounded-full px-2 py-2.5 font-sans text-xs font-semibold transition ${
                        taken
                          ? "cursor-not-allowed bg-black/5 text-ink/30 line-through"
                          : selected
                            ? "bg-goldtan text-white shadow"
                            : "bg-white text-ink shadow-sm hover:shadow"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              {!barberId && (
                <p className="mt-2 font-serif text-xs text-ink/60">
                  Pick a barber first — slots are per barber.
                </p>
              )}
            </div>

            {/* Step 4 — details */}
            <div className="mt-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-ink">
                4 · Your details
              </p>
              <div className="mt-3 space-y-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 font-sans text-sm outline-none focus:border-forest"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp number"
                  inputMode="tel"
                  className="w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 font-sans text-sm outline-none focus:border-forest"
                />
              </div>
              <button
                type="button"
                onClick={confirm}
                disabled={!barberId || !serviceId || !time}
                className="mt-5 w-full rounded-full bg-forest px-5 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep disabled:cursor-not-allowed disabled:opacity-40"
              >
                Confirm booking{service ? ` · ₹${service.price}` : ""}
              </button>
              <p className="mt-2 text-center font-serif text-xs text-ink/50">
                No advance needed — pay at the shop.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function OwnerModal({
  open,
  onClose,
  refreshKey,
}: {
  open: boolean;
  onClose: () => void;
  refreshKey: number;
}) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"today" | "all">("today");

  useEffect(() => {
    if (open) setBookings(loadBookings());
  }, [open, refreshKey]);

  if (!open) return null;

  const shown = filter === "today"
    ? bookings.filter((b) => b.date === todayIso())
    : [...bookings].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  return (
    <div
      className="animate-fh-fade-in fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Today's bookings"
      onClick={onClose}
    >
      <div
        className="animate-fh-pop max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-paper p-6 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <XButton onClick={onClose} />
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-goldtan">
            Shop owner
          </p>
          <h3 className="mt-1 font-slab text-3xl font-bold uppercase leading-none text-ink">
            Today&apos;s bookings
          </h3>
        </div>

        <div className="mt-5 flex gap-2">
          {(["today", "all"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider transition ${
                filter === f ? "bg-forest text-white" : "bg-white text-ink shadow-sm"
              }`}
            >
              {f === "today" ? "Today" : "All bookings"}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-white p-5 text-center font-serif text-sm text-ink/60 shadow-sm">
            No bookings {filter === "today" ? "today" : "yet"}. When a customer
            books a chair, it appears here instantly.
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {shown.map((b) => {
              const barber = BARBERS.find((x) => x.id === b.barber);
              const service = SERVICES.find((x) => x.id === b.service);
              return (
                <li key={b.id} className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-slab text-lg font-bold uppercase leading-tight text-ink">
                        {b.time} · {barber?.name ?? b.barber}
                      </p>
                      <p className="font-serif text-sm text-ink/70">
                        {service?.name ?? b.service} — {b.customer_name} · {b.phone}
                      </p>
                      <p className="font-sans text-xs text-ink/50">
                        {formatDate(b.date)} · #{b.id}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookings(cancelBooking(loadBookings(), b.id))}
                      className="shrink-0 rounded-full border border-red-200 px-3 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-red-600 transition hover:bg-red-50"
                    >
                      Cancel
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
