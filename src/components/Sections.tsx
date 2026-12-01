"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  BARBERS,
  CATEGORIES,
  COMING_SOON,
  GUIDES,
  HANDSOME_IMG,
  HERO_POSTER,
  HERO_VIDEO,
  PRODUCTS,
  ROUTINE_IMG,
  ROUTINE_STEPS,
  SERVICES,
  SHOP,
  SOON_IMG_1,
  SOON_IMG_2,
  STORY_IMG_TALL,
  STORY_IMG_WIDE,
  type Product,
} from "@/data/catalog";
import Logo from "@/components/Logo";

/* ---------------- Scroll reveal wrapper ---------------- */

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    // Fallback: never leave content invisible
    const t = window.setTimeout(() => el.classList.add("is-visible"), 1800);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="text-center">
      {eyebrow && (
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-goldtan">
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 font-slab text-4xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

/* ---------------- Hero: looping video background ---------------- */

export function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section id="top" className="relative flex min-h-[86vh] items-end overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-40 sm:px-6">
        <p className="animate-fh-rise font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-goldtanlight">
          Jayanagar · Bengaluru · Since day one, a cut above
        </p>
        <h1 className="animate-fh-rise-delay mt-3 max-w-3xl font-slab text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl">
          Sharp cuts.
          <br />
          Old soul.
        </h1>
        <p className="animate-fh-rise-delay-2 mt-4 max-w-xl font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/85 sm:text-sm">
          Classic barber chairs, hot lather and straight-razor shaves — in the
          heart of Jayanagar. Walk in, or book a chair and skip the wait.
        </p>
        <div className="animate-fh-rise-delay-2 mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onBook}
            className="rounded-full bg-forest px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:bg-forestdeep"
          >
            Book a reservation
          </button>
          <a
            href="#shop"
            className="rounded-full bg-goldtan px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:opacity-90"
          >
            Shop all products
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Authentic and Old-Fashioned ---------------- */

export function Story({ onBook }: { onBook: () => void }) {
  return (
    <section id="story" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-goldtan">
            Est. in Jayanagar
          </p>
          <h2 className="mt-2 font-slab text-4xl font-bold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Authentic and
            <br />
            old-fashioned
          </h2>
          <p className="mt-5 font-serif text-lg leading-relaxed text-ink/75">
            At Fade House, we bring you nostalgia with a modern twist. From the
            authentic barber chairs and our old-fashioned hot lather and
            straightedge razor shaves to a relaxing head and neck massage, we set
            a new standard for barbershops. Whether you want a traditional short
            haircut or a more contemporary style, come and experience why a seat
            at Fade House is simply a cut above the rest.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onBook}
              className="rounded-full bg-forest px-6 py-3 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep"
            >
              Find a location
            </button>
            <a
              href="#services"
              className="rounded-full border border-ink/20 px-6 py-3 font-sans text-sm font-bold uppercase tracking-wider text-ink transition hover:bg-black/5"
            >
              See services &amp; prices
            </a>
          </div>
        </Reveal>
        <Reveal className="grid grid-cols-2 gap-4">
          <span className="relative block h-80 overflow-hidden rounded-3xl sm:h-96">
            <Image src={STORY_IMG_TALL} alt="A barber giving a client a facial treatment" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
          </span>
          <span className="relative mt-10 block h-80 overflow-hidden rounded-3xl sm:h-96">
            <Image src={STORY_IMG_WIDE} alt="Inside the Fade House shop" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Shop by Category (manual carousel) ---------------- */

export function CategoryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const visible = 3.5;
  const maxIndex = Math.max(0, CATEGORIES.length - Math.floor(visible));

  const slide = (dir: 1 | -1) => {
    const next = Math.min(maxIndex, Math.max(0, index + dir));
    setIndex(next);
    const track = trackRef.current;
    if (track) {
      const card = track.querySelector<HTMLElement>("[data-cat-card]");
      const w = card ? card.offsetWidth + 16 : 280;
      track.scrollTo({ left: next * w, behavior: "smooth" });
    }
  };

  return (
    <section id="categories" className="bg-forest py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-goldtanlight">
                Everything a gentleman needs
              </p>
              <h2 className="mt-2 font-slab text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl">
                Shop by category
              </h2>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => slide(-1)}
                disabled={index === 0}
                aria-label="Previous categories"
                className="grid h-11 w-11 place-items-center rounded-md bg-black text-lg text-white transition disabled:opacity-30"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => slide(1)}
                disabled={index >= maxIndex}
                aria-label="Next categories"
                className="grid h-11 w-11 place-items-center rounded-md bg-black text-lg text-white transition disabled:opacity-30"
              >
                →
              </button>
            </div>
          </div>
        </Reveal>
        <div
          ref={trackRef}
          className="no-scrollbar mt-8 flex gap-4 overflow-x-auto pb-1"
          aria-label="Product categories"
        >
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href="#shop"
              data-cat-card
              className="group relative h-64 w-56 shrink-0 overflow-hidden rounded-2xl sm:w-64"
            >
              <Image
                src={c.img}
                alt={c.label}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="256px"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <span className="absolute bottom-4 left-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-white">
                {c.label}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-4 font-sans text-xs text-white/60">
          {index + 1} – {Math.min(CATEGORIES.length, index + 4)} of {CATEGORIES.length} categories
        </p>
      </div>
    </section>
  );
}

/* ---------------- Shop Best Sellers ---------------- */

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-goldtan" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(Math.round(rating))}
      {"☆".repeat(5 - Math.round(rating))}
    </span>
  );
}

export function BestSellers({
  query,
  onQuickView,
  onAdd,
}: {
  query: string;
  onQuickView: (p: Product) => void;
  onAdd: (p: Product) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const list = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.vendor.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q)
      )
    : PRODUCTS;

  return (
    <section id="shop" className="bg-mist py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="Tried by our barbers" title="Shop best sellers" />
          <p className="mx-auto mt-3 max-w-xl text-center font-serif text-base text-ink/70">
            The same products we use in the chair, bottled for your bathroom shelf.
          </p>
          {q && (
            <p className="mt-3 text-center font-sans text-sm text-ink/60">
              {list.length} result{list.length === 1 ? "" : "s"} for “{query}”
            </p>
          )}
        </Reveal>
        {list.length === 0 ? (
          <p className="mt-10 text-center font-serif text-base text-ink/60">
            Nothing matches “{query}” yet — try “tonic”, “clay” or “pomade”.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {list.map((p) => (
              <article
                key={p.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                onMouseEnter={() => setHovered(p.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <button
                  type="button"
                  onClick={() => onQuickView(p)}
                  className="relative block h-52 w-full overflow-hidden text-left sm:h-64"
                  aria-label={`View ${p.name}`}
                >
                  <Image
                    src={hovered === p.id ? p.imgAlt : p.img}
                    alt={p.name}
                    fill
                    className="object-cover transition duration-500"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </button>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="font-serif text-xs italic text-goldtan">{p.vendor}</p>
                  <h3 className="mt-1 font-sans text-sm font-bold uppercase tracking-wider text-ink sm:text-base">
                    {p.name}
                  </h3>
                  <p className="mt-1 font-sans text-xs text-ink/60">
                    <Stars rating={p.rating} /> {p.rating} · {p.reviews} reviews
                  </p>
                  <p className="mt-1 hidden font-serif text-sm text-ink/60 sm:block">{p.tagline}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="font-sans text-base font-bold text-ink sm:text-lg">₹{p.price}</p>
                    <button
                      type="button"
                      onClick={() => onAdd(p)}
                      className="rounded-full bg-sage px-4 py-2 font-sans text-[11px] font-bold uppercase tracking-wider text-white transition hover:opacity-90"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- Services & prices + barbers ---------------- */

export function ServicesAndBarbers({ onBook }: { onBook: () => void }) {
  return (
    <section id="services" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="No surprises at the till" title="Services & prices" />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-2xl">
          <ul className="divide-y divide-ink/10 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            {SERVICES.map((s) => (
              <li key={s.id} className="flex items-baseline gap-3 py-4 first:pt-0 last:pb-0">
                <span>
                  <span className="block font-slab text-xl font-bold uppercase text-ink">{s.name}</span>
                  <span className="block font-serif text-sm text-ink/60">{s.blurb}</span>
                </span>
                <span aria-hidden className="flex-1 border-b border-dotted border-ink/25" />
                <span className="text-right">
                  <span className="block font-sans text-lg font-bold text-forest">₹{s.price}</span>
                  <span className="block font-sans text-[11px] uppercase tracking-wider text-ink/50">
                    {s.minutes} min
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={onBook}
              className="rounded-full bg-forest px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep"
            >
              Book a chair
            </button>
          </div>
        </Reveal>

        <Reveal className="mt-20">
          <SectionHeading eyebrow="The chairs" title="Meet your barbers" />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {BARBERS.map((b) => (
            <Reveal key={b.id}>
              <article className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="relative block h-72 overflow-hidden">
                  <Image
                    src={b.img}
                    alt={`${b.name}, barber at Fade House`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </span>
                <div className="p-5">
                  <h3 className="font-slab text-2xl font-bold uppercase text-ink">{b.name}</h3>
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-goldtan">
                    {b.speciality}
                  </p>
                  <p className="mt-2 font-serif text-sm leading-relaxed text-ink/70">{b.blurb}</p>
                  <button
                    type="button"
                    onClick={onBook}
                    className="mt-4 rounded-full border border-forest px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-forest transition hover:bg-forest hover:text-white"
                  >
                    Book with {b.name}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- The Perfect Shave Routine ---------------- */

export function ShaveRoutine({ onAdd }: { onAdd: (p: Product) => void }) {
  const [active, setActive] = useState(0);
  const step = ROUTINE_STEPS[active];
  const linked = PRODUCTS.find((p) => p.id === "shave-prep");

  return (
    <section id="routine" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="text-center font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-goldtan">
            The perfect shave routine
          </p>
          <h2 className="mt-2 text-center font-slab text-4xl font-bold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Tested by barbers.
            <br />
            Approved by men.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-3xl">
            <span className="relative block h-96 w-full lg:h-full lg:min-h-[480px]">
              <Image src={ROUTINE_IMG} alt="Shave products on a wooden surface" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </span>
            <span className="absolute bottom-4 left-4 flex gap-2">
              {ROUTINE_STEPS.map((s, i) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Step ${s.n}: ${s.title}`}
                  className={`grid h-10 w-10 place-items-center rounded-full font-sans text-sm font-bold transition ${
                    active === i ? "bg-white text-ink shadow-lg" : "bg-forest text-white"
                  }`}
                >
                  {s.n}
                </button>
              ))}
            </span>
          </Reveal>
          <Reveal className="flex flex-col justify-between rounded-3xl bg-black p-6 text-white sm:p-10">
            <div>
              <ol className="space-y-3">
                {ROUTINE_STEPS.map((s, i) => (
                  <li key={s.n}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-white/5"
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-sans text-sm font-bold ${
                          active === i ? "bg-white text-black" : "bg-forest text-white"
                        }`}
                      >
                        {s.n}
                      </span>
                      <span className={`font-sans text-sm font-bold uppercase tracking-wider ${active === i ? "text-white" : "text-white/60"}`}>
                        {s.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="mt-6 border-t border-white/15 pt-6">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-goldtanlight">
                  Step {step.n} · {step.name}
                </p>
                <p className="mt-2 font-serif text-base leading-relaxed text-white/85">{step.desc}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {linked && (
                <button
                  type="button"
                  onClick={() => onAdd(linked)}
                  className="rounded-full bg-forest px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep"
                >
                  Add {linked.name} · ₹{linked.price}
                </button>
              )}
              <a
                href="#shop"
                className="rounded-full bg-goldtan px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
              >
                Shop the routine
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Groom University ---------------- */

export function GroomUniversity() {
  return (
    <section id="groom" className="overflow-hidden bg-black py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <Reveal>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-goldtan font-slab text-3xl font-bold text-goldtan">
            F
          </span>
          <h2 className="mt-4 font-slab text-4xl font-bold uppercase leading-none tracking-tight text-white sm:text-5xl">
            Groom University
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-base leading-relaxed text-white/75">
            Are you a gent who doesn&apos;t know what to do once you get home
            from the barbershop? Don&apos;t worry — we&apos;re here to teach you
            everything we know about men&apos;s grooming.
          </p>
        </Reveal>
      </div>
      <div aria-hidden className="mt-10 whitespace-nowrap">
        <p className="animate-fh-marquee inline-block font-sans text-5xl font-bold uppercase tracking-wide sm:text-7xl">
          <span className="text-outline">Welcome to Groom University •&nbsp;</span>
          <span className="text-outline">Welcome to Groom University •&nbsp;</span>
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3">
        {GUIDES.map((g) => (
          <Reveal key={g.title}>
            <article className="overflow-hidden rounded-3xl bg-white shadow-sm">
              <span className="relative block h-48">
                <Image src={g.img} alt={g.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <span className="font-serif text-lg italic text-white">Fade House Guides</span>
                </span>
              </span>
              <div className="p-5">
                <h3 className="font-slab text-xl font-bold uppercase leading-tight text-ink">{g.title}</h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-ink/65">{g.excerpt}</p>
                <span className="mt-4 block rounded-full bg-forest px-5 py-2.5 text-center font-sans text-xs font-bold uppercase tracking-wider text-white">
                  Read more
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Coming Soon ---------------- */

export function ComingSoon() {
  return (
    <section id="soon" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <Reveal className="grid grid-cols-2 gap-4">
          <span className="relative block h-72 overflow-hidden rounded-3xl sm:h-80">
            <Image src={SOON_IMG_1} alt="A smiling client in a barber's cape" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
          </span>
          <span className="relative mt-10 block h-72 overflow-hidden rounded-3xl sm:h-80">
            <Image src={SOON_IMG_2} alt="The outside of a Fade House shop" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
          </span>
        </Reveal>
        <Reveal>
          <h2 className="font-slab text-4xl font-bold uppercase leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Coming soon!
          </h2>
          <p className="mt-4 font-serif text-lg leading-relaxed text-ink/75">
            We&apos;re currently working on opening Fade House chairs in the
            following neighbourhoods. Same chairs, same hot lather, same
            standard — closer to you.
          </p>
          <ul className="mt-5 list-disc space-y-1 pl-6 font-serif text-base text-ink/80">
            {COMING_SOON.map((n) => (
              <li key={n}>{n}, Bengaluru</li>
            ))}
          </ul>
          <a
            href="#visit"
            className="mt-7 inline-block rounded-full bg-forest px-6 py-3 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep"
          >
            View all locations
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Holiday banner + icon strip ---------------- */

export function HolidayBanner() {
  return (
    <section className="bg-forest py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
        <Reveal>
          <h2 className="font-slab text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl">
            Make it a handsome holiday
          </h2>
          <p className="mt-2 max-w-xl font-serif text-base text-white/80">
            From his morning routine to a seat at Fade House — find a gift that
            feels like him.
          </p>
        </Reveal>
        <Reveal>
          <a
            href="#shop"
            className="inline-block rounded-full bg-goldtan px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-90"
          >
            Shop the gift guide
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function IconStrip({ onBook }: { onBook: () => void }) {
  const items = [
    { label: "Find a location", href: "#visit", icon: "◎" },
    { label: "Book a reservation", href: undefined, icon: "✂" },
    { label: "Download the app", href: "#top", icon: "↓" },
    { label: "Buy a gift card", href: "#shop", icon: "🎁" },
  ];
  return (
    <section className="bg-black py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
        {items.map((it) => (
          <Reveal key={it.label}>
            {it.href ? (
              <a href={it.href} className="flex flex-col items-center gap-3 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-goldtan text-xl text-goldtan">
                  {it.icon}
                </span>
                <span className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-white">
                  {it.label}
                </span>
              </a>
            ) : (
              <button type="button" onClick={onBook} className="flex flex-col items-center gap-3 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-goldtan text-xl text-goldtan">
                  {it.icon}
                </span>
                <span className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-white">
                  {it.label}
                </span>
              </button>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Visit Us (map) ---------------- */

export function VisitUs({ onBook }: { onBook: () => void }) {
  return (
    <section id="visit" className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow="Come say hello" title="Visit us" />
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <Reveal className="overflow-hidden rounded-3xl shadow-sm lg:col-span-3">
            <iframe
              title="Map — Fade House Barbers, Jayanagar 8th Block, Bengaluru"
              src={SHOP.mapEmbed}
              className="h-80 w-full border-0 lg:h-full lg:min-h-[380px]"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="rounded-3xl bg-forest p-7 text-white lg:col-span-2">
            <h3 className="font-slab text-2xl font-bold uppercase">Fade House Barbers</h3>
            <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-goldtanlight">
              Jayanagar 8th Block
            </p>
            <dl className="mt-5 space-y-3 font-serif text-sm leading-relaxed text-white/85">
              <div>
                <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-goldtanlight">Address</dt>
                <dd>{SHOP.address}</dd>
              </div>
              <div>
                <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-goldtanlight">Hours</dt>
                <dd>{SHOP.hours} · {SHOP.lastSlot}</dd>
              </div>
              <div>
                <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-goldtanlight">Phone</dt>
                <dd>
                  <a href={SHOP.phoneHref} className="underline">{SHOP.phoneDisplay}</a>
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SHOP.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-goldtan px-5 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
              >
                Get directions
              </a>
              <button
                type="button"
                onClick={onBook}
                className="rounded-full bg-white px-5 py-3 font-sans text-xs font-bold uppercase tracking-wider text-forest transition hover:bg-white/90"
              >
                Book a chair
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

export function Footer({ onBook, onOwnerOpen }: { onBook: () => void; onOwnerOpen: () => void }) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs font-serif text-sm leading-relaxed text-white/65">
            Authentic and old-fashioned, with a modern twist. Classic cuts, hot
            lather and straight-razor shaves in Jayanagar, Bengaluru.
          </p>
          <button
            type="button"
            onClick={onBook}
            className="mt-5 rounded-full bg-forest px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep"
          >
            Book a reservation
          </button>
        </div>
        <nav aria-label="Our company">
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-goldtan">Our company</h3>
          <ul className="mt-4 space-y-2.5 font-serif text-sm text-white/75">
            <li><a href="#story" className="hover:text-white">About Fade House</a></li>
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#soon" className="hover:text-white">New locations</a></li>
            <li><a href="#groom" className="hover:text-white">Groom University</a></li>
            <li><button type="button" onClick={onOwnerOpen} className="hover:text-white">Shop owner — bookings</button></li>
          </ul>
        </nav>
        <nav aria-label="Need help">
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-goldtan">Need help?</h3>
          <ul className="mt-4 space-y-2.5 font-serif text-sm text-white/75">
            <li><a href="#visit" className="hover:text-white">Find us</a></li>
            <li><a href={SHOP.phoneHref} className="hover:text-white">Call the shop</a></li>
            <li><a href={SHOP.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp us</a></li>
            <li><a href="#services" className="hover:text-white">Prices</a></li>
            <li><a href="#top" className="hover:text-white">Back to top</a></li>
          </ul>
        </nav>
        <div>
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-goldtan">
            Join our list
          </h3>
          <p className="mt-4 font-serif text-sm text-white/75">
            Enter your email — 15% off your first order.
          </p>
          {joined ? (
            <p className="mt-4 rounded-2xl bg-forest p-4 font-serif text-sm text-white">
              You&apos;re on the list. Show this screen at the shop for 15% off your first cut.
            </p>
          ) : (
            <form
              className="mt-4 flex overflow-hidden rounded-full bg-goldtan p-1"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setJoined(true);
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email for 15% off"
                className="min-w-0 flex-1 bg-transparent px-4 font-sans text-sm text-white outline-none placeholder:text-white/70"
              />
              <button
                type="submit"
                aria-label="Join the list"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-lg text-ink"
              >
                →
              </button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 font-sans text-[11px] uppercase tracking-wider text-white/50 sm:px-6">
          <span>Privacy Policy · Terms of Service · Accessibility</span>
          <span>Demo site — prices and barbers are examples</span>
        </div>
      </div>
      <div className="bg-goldtan px-4 py-3 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
        © 2026, Fade House Barbers · Jayanagar, Bengaluru · Walk-ins welcome
      </div>
    </footer>
  );
}

/* ---------------- Bringing Back Handsome banner ---------------- */

export function HandsomeBanner({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <span className="relative block h-[70vh] min-h-[480px] w-full">
        <Image src={HANDSOME_IMG} alt="A barber at work in a dark barbershop" fill className="object-cover" sizes="100vw" />
      </span>
      <span className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col items-start justify-center px-4 sm:px-6">
        <Reveal>
          <h2 className="max-w-3xl font-slab text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl">
            Bringing back
            <br />
            handsome
          </h2>
          <p className="mt-4 max-w-xl font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/85 sm:text-sm">
            Since our first chair — real barbers, real hot lather, real time
            taken over every cut.
          </p>
          <span className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onBook}
              className="rounded-full bg-forest px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:bg-forestdeep"
            >
              Book a reservation
            </button>
            <a
              href="#shop"
              className="rounded-full bg-goldtan px-7 py-3.5 font-sans text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-90"
            >
              Shop all products
            </a>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
