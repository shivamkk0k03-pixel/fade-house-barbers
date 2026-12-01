"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";

const NAV: { label: string; href: string }[] = [
  { label: "Hair", href: "#categories" },
  { label: "Face", href: "#categories" },
  { label: "Body", href: "#shop" },
  { label: "Tools", href: "#shop" },
  { label: "Bundles & Sets", href: "#shop" },
  { label: "Brands", href: "#shop" },
  { label: "Apparel", href: "#categories" },
  { label: "Last Chance", href: "#shop" },
  { label: "Holidays", href: "#groom" },
];

export default function Header({
  cartCount,
  onCartOpen,
  onBook,
  onOwnerOpen,
  query,
  onQuery,
}: {
  cartCount: number;
  onCartOpen: () => void;
  onBook: () => void;
  onOwnerOpen: () => void;
  query: string;
  onQuery: (q: string) => void;
}) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Hide on scroll down (past 140px), show on scroll up
      setHidden(y > 140 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-goldtan px-4 py-2 text-center">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-white sm:text-xs">
          Walk-ins welcome · Free consultation with your first visit · Book online &amp; skip the wait
        </p>
      </div>

      {/* Sticky header */}
      <header
        className={`sticky top-0 z-[60] border-b border-ink/10 bg-paper/95 backdrop-blur transition-transform duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6">
          <Logo />

          {/* Search */}
          <form
            className="hidden min-w-0 flex-1 items-center rounded-full border border-forest/40 bg-white px-4 py-2.5 md:flex"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-forest" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search tonics, clays, pomades…"
              aria-label="Search the shop"
              className="min-w-0 flex-1 bg-transparent px-3 font-sans text-sm outline-none placeholder:text-ink/40"
            />
          </form>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOwnerOpen}
              className="hidden rounded-full px-3 py-2 font-sans text-[11px] font-semibold uppercase tracking-wider text-ink/60 transition hover:text-ink lg:block"
            >
              Shop owner
            </button>
            <button
              type="button"
              onClick={onBook}
              className="hidden items-center gap-2 rounded-full bg-forest px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep sm:flex"
            >
              <span aria-hidden className="inline-block h-3 w-3 rounded-full border-2 border-goldtan" />
              Locations &amp; Reservations
            </button>
            <button
              type="button"
              onClick={onCartOpen}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:shadow"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 7h12l1.5 13.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7Z" />
                <path d="M9 10V6a3 3 0 0 1 6 0v4" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-goldtan px-1 font-sans text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Nav row */}
        <nav aria-label="Shop categories" className="border-t border-ink/10">
          <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto px-4 py-2.5 sm:gap-7 sm:px-6">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                className="whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/80 transition hover:text-forest sm:text-xs"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#visit"
              className="ml-auto whitespace-nowrap font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-goldtan transition hover:text-forest sm:text-xs"
            >
              Find a location
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
