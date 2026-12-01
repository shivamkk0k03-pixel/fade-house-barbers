"use client";

import { useCallback, useState } from "react";
import Header from "@/components/Header";
import {
  BestSellers,
  CategoryCarousel,
  ComingSoon,
  Footer,
  GroomUniversity,
  HandsomeBanner,
  Hero,
  HolidayBanner,
  IconStrip,
  ServicesAndBarbers,
  ShaveRoutine,
  Story,
  VisitUs,
} from "@/components/Sections";
import { BookingModal, OwnerModal } from "@/components/BookingModal";
import {
  CartDrawer,
  EntryPopup,
  QuickView,
  WhatsAppButton,
  type CartLine,
} from "@/components/Popups";
import type { Product } from "@/data/catalog";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [ownerRefresh, setOwnerRefresh] = useState(0);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [query, setQuery] = useState("");

  const openBooking = useCallback(() => setBookingOpen(true), []);

  const addToCart = useCallback((p: Product) => {
    setCart((prev) => {
      const found = prev.find((l) => l.product.id === p.id);
      if (found) {
        return prev.map((l) =>
          l.product.id === p.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { product: p, qty: 1 }];
    });
  }, []);

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);

  return (
    <main className="min-h-screen bg-paper">
      <Header
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onBook={openBooking}
        onOwnerOpen={() => setOwnerOpen(true)}
        query={query}
        onQuery={setQuery}
      />

      <Hero onBook={openBooking} />
      <HandsomeBanner onBook={openBooking} />
      <Story onBook={openBooking} />
      <CategoryCarousel />
      <BestSellers query={query} onQuickView={setQuickView} onAdd={addToCart} />
      <ServicesAndBarbers onBook={openBooking} />
      <ShaveRoutine onAdd={addToCart} />
      <GroomUniversity />
      <ComingSoon />
      <HolidayBanner />
      <IconStrip onBook={openBooking} />
      <VisitUs onBook={openBooking} />
      <Footer onBook={openBooking} onOwnerOpen={() => setOwnerOpen(true)} />

      {/* Pop-ups & overlays */}
      <EntryPopup />
      <WhatsAppButton onBook={openBooking} />
      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        onChanged={() => setOwnerRefresh((n) => n + 1)}
      />
      <OwnerModal
        open={ownerOpen}
        onClose={() => setOwnerOpen(false)}
        refreshKey={ownerRefresh}
      />
      <QuickView product={quickView} onClose={() => setQuickView(null)} onAdd={addToCart} />
      {cartOpen && (
        <CartDrawer
          lines={cart}
          onClose={() => setCartOpen(false)}
          onClear={() => setCart([])}
        />
      )}

      {/* Demo pill */}
      <span className="fixed bottom-5 left-5 z-[70] rounded-full bg-black/70 px-3 py-1.5 font-sans text-[11px] font-bold uppercase tracking-wider text-white">
        Demo
      </span>
    </main>
  );
}
