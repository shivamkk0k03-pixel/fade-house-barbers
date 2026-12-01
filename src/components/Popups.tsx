"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SHOP, type Product } from "@/data/catalog";

/* ---------------- Entry pop-up: 15% off ---------------- */

export function EntryPopup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("fh_popup_seen")) return;
    } catch {
      /* ignore */
    }
    const t = window.setTimeout(() => setShow(true), 1500);
    return () => window.clearTimeout(t);
  }, []);

  const close = () => {
    setShow(false);
    try {
      window.sessionStorage.setItem("fh_popup_seen", "1");
    } catch {
      /* ignore */
    }
  };

  if (!show) return null;

  return (
    <div
      className="animate-fh-fade-in fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Get 15% off your first visit"
      onClick={close}
    >
      <div
        className="animate-fh-pop relative w-full max-w-md overflow-hidden rounded-3xl bg-paper shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-40">
          <Image
            src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=900&auto=format&fit=crop"
            alt="Inside Fade House Barbers"
            fill
            className="object-cover"
            sizes="448px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-xl leading-none text-ink"
          >
            ×
          </button>
          <p className="absolute bottom-3 left-5 font-slab text-2xl font-bold uppercase leading-none text-white">
            Want 15% off?
          </p>
        </div>
        <div className="p-6">
          {claimed ? (
            <p className="text-center font-serif text-base text-ink">
              You&apos;re in. Show this screen at the shop and we will take 15%
              off your first cut. See you in the chair.
            </p>
          ) : (
            <>
              <p className="font-serif text-sm leading-relaxed text-ink/70">
                Join the Fade House list and get 15% off your first visit, plus
                first word on new chairs and offers. No spam — one message a month,
                at most.
              </p>
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setClaimed(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-4 py-3 font-sans text-sm outline-none focus:border-forest"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-goldtan px-5 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
                >
                  Claim 15% off
                </button>
              </form>
              <button
                type="button"
                onClick={close}
                className="mt-3 w-full text-center font-sans text-xs text-ink/50 underline"
              >
                No thanks, I&apos;ll pay full price
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Floating WhatsApp button ---------------- */

export function WhatsAppButton({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      {open && (
        <div className="animate-fh-pop w-64 rounded-3xl bg-white p-4 shadow-2xl">
          <p className="font-slab text-lg font-bold uppercase text-ink">Talk to the shop</p>
          <p className="font-serif text-xs text-ink/60">We reply within shop hours, 10 AM – 9 PM.</p>
          <div className="mt-3 space-y-2">
            <a
              href={SHOP.phoneHref}
              className="block rounded-full bg-forest px-4 py-2.5 text-center font-sans text-xs font-bold uppercase tracking-wider text-white"
            >
              Call the shop
            </a>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onBook();
              }}
              className="block w-full rounded-full bg-goldtan px-4 py-2.5 text-center font-sans text-xs font-bold uppercase tracking-wider text-white"
            >
              Book a chair
            </button>
            <a
              href={SHOP.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="block rounded-full border border-ink/15 px-4 py-2.5 text-center font-sans text-xs font-bold uppercase tracking-wider text-ink"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close contact options" : "Contact Fade House Barbers on WhatsApp"}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"
      >
        <span aria-hidden className="animate-fh-pulse-ring absolute inset-0 rounded-full bg-[#25D366]" />
        <span className="animate-fh-wiggle relative block">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
          </svg>
        </span>
      </button>
    </div>
  );
}

/* ---------------- Product quick view ---------------- */

export function QuickView({
  product,
  onClose,
  onAdd,
}: {
  product: Product | null;
  onClose: () => void;
  onAdd: (p: Product) => void;
}) {
  if (!product) return null;
  return (
    <div
      className="animate-fh-fade-in fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="animate-fh-pop relative w-full max-w-lg overflow-hidden rounded-t-3xl bg-paper shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-xl leading-none text-ink"
        >
          ×
        </button>
        <div className="relative h-72 w-full">
          <Image src={product.img} alt={product.name} fill className="object-cover" sizes="512px" />
        </div>
        <div className="p-6">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-goldtan">
            {product.vendor}
          </p>
          <h3 className="mt-1 font-slab text-3xl font-bold uppercase leading-none text-ink">
            {product.name}
          </h3>
          <p className="mt-2 font-serif text-sm text-ink/70">{product.tagline}</p>
          <p className="mt-3 font-sans text-sm text-ink">
            <span className="text-goldtan">{"★".repeat(Math.round(product.rating))}</span>{" "}
            {product.rating} · {product.reviews} reviews
          </p>
          <div className="mt-4 flex items-center justify-between">
            <p className="font-sans text-2xl font-bold text-forest">₹{product.price}</p>
            <button
              type="button"
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="rounded-full bg-sage px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Cart drawer ---------------- */

export type CartLine = { product: Product; qty: number };

export function CartDrawer({
  lines,
  onClose,
  onClear,
}: {
  lines: CartLine[];
  onClose: () => void;
  onClear: () => void;
}) {
  const total = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  return (
    <div
      className="animate-fh-fade-in fixed inset-0 z-[80] bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
      onClick={onClose}
    >
      <div
        className="animate-fh-pop absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-paper p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-slab text-2xl font-bold uppercase text-ink">Your cart</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full bg-black/5 text-xl leading-none text-ink"
          >
            ×
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="mt-8 text-center font-serif text-sm text-ink/60">
            Your cart is empty. Add a tonic, a clay or a pomade from the shop below.
          </p>
        ) : (
          <>
            <ul className="mt-6 flex-1 space-y-4 overflow-y-auto">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 rounded-2xl bg-white p-3 shadow-sm">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={product.img} alt={product.name} fill className="object-cover" sizes="64px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-slab text-base font-bold uppercase text-ink">
                      {product.name}
                    </span>
                    <span className="block font-sans text-xs text-ink/60">Qty {qty}</span>
                    <span className="block font-sans text-sm font-bold text-forest">
                      ₹{product.price * qty}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-ink/10 pt-4">
              <div className="flex justify-between font-sans text-base font-bold text-ink">
                <span>Subtotal</span>
                <span>₹{total}</span>
              </div>
              <a
                href={`${SHOP.whatsappHref.replace("I%20want%20to%20book%20a%20chair.", `I%20want%20to%20order%20from%20the%20shop%20(total%20%E2%82%B9${total}).`)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block rounded-full bg-forest px-5 py-3 text-center font-sans text-sm font-bold uppercase tracking-wider text-white"
              >
                Order on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClear}
                className="mt-2 w-full text-center font-sans text-xs text-ink/50 underline"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
