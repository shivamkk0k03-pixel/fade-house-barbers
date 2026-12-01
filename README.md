# Fade House Barbers — demo barbershop website

A demo barbershop website for **Fade House Barbers**, a fictional shop in
Jayanagar, Bengaluru. Built as a standalone Next.js (App Router, TypeScript,
Tailwind CSS) site so it can be pushed to GitHub and deployed to Vercel.

This is a **demo**: the shop, barbers, prices and products are examples, not a
real business. No content, photos or branding were taken from any other
barbershop — all copy is original, and all photos/video are free stock
(Unsplash / Mixkit) loaded from remote URLs. No binary media files are
committed to this repo.

## What's inside

- **One-page storefront** in the classic barbershop style: off-white `#FAFAFA`,
  dark forest green `#2C4F44`, muted gold-tan `#91805D`, black sections.
  Slab-serif uppercase headings, serif body, geometric sans labels, pill buttons.
- **Hero** with a looping muted stock video background, headline and two CTAs.
- **Shop by Category** manual carousel (HAIR, FACE, SHAVING, BEARD, BODY,
  TOOLS, APPAREL) with square arrow buttons, one card per click.
- **Shop Best Sellers** with hover lift, star ratings, quick-view pop-up and
  a working cart (stored in React state; order via WhatsApp).
- **Services & prices** (Haircut ₹299, Beard Trim ₹199, Haircut + Beard
  ₹449, Head Massage ₹249, Kids Cut ₹199) and **three barbers** (Arjun —
  fades, Ravi — beard & shave, Kabir — classic cuts).
- **The Perfect Shave Routine** — numbered hotspots 1–4 swapping the step
  content in a black panel.
- **Groom University** with a scrolling marquee and three guide cards.
- **Coming Soon** (Indiranagar, Koramangala, HSR Layout, Whitefield,
  Malleshwaram), a holiday banner and a 4-icon strip.
- **Visit Us** map section (OpenStreetMap embed of Jayanagar) with address,
  hours and Get Directions.
- **Pop-ups**: 15%-off entry pop-up, floating WhatsApp button (wiggle + pulse
  ring) opening a Call / Book a chair / WhatsApp panel, and every
  "Book a Reservation" button opening the booking flow as a modal.

## Booking (the core feature)

Pick a barber → pick a service → pick a day and an hourly slot (10:00 AM –
8:00 PM) → enter name and phone → confirmation panel with all details.
A booked slot is **blocked** so it cannot be booked twice.

Bookings are stored in the browser's `localStorage`. The **shop-owner view**
("Shop owner" in the header, or "Shop owner — bookings" in the footer) lists
today's bookings (or all bookings) with a **Cancel** button that frees the
slot.

### Moving the backend to Supabase later

The booking data model is deliberately shaped 1:1 for a Supabase table:

```sql
create table bookings (
  id text primary key,
  customer_name text not null,
  phone text not null,
  barber text not null,
  service text not null,
  date date not null,
  time text not null,
  created_at timestamptz not null default now()
);
```

When the move happens, the only change is in `src/lib/bookings.ts`: replace
the `localStorage` read/write with Supabase queries of the same shape. No
page or component needs to change.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Deploy

Push this repo to GitHub, then import it in Vercel (framework preset:
Next.js). No environment variables are needed — everything is client-side
and all media is remote.
