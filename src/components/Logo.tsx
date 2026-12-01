export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Fade House Barbers — home">
      {/* FH monogram: forest-green disc, gold ring, barber-pole stripe, scissors */}
      <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-forest ring-2 ring-goldtan">
        {/* barber-pole stripe down the edge */}
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-2"
          style={{
            background:
              "repeating-linear-gradient(180deg, #91805D 0 6px, #FAFAFA 6px 12px, #2C4F44 12px 18px, #FAFAFA 18px 24px)",
          }}
        />
        <span className="relative font-slab text-xl font-bold tracking-tight text-white">
          FH
        </span>
        {/* scissors */}
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="absolute bottom-1 right-1 h-3.5 w-3.5 text-goldtan"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="6" cy="6" r="2.4" />
          <circle cx="6" cy="18" r="2.4" />
          <path d="M8.2 7.8 20 19M8.2 16.2 20 5" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-slab text-[22px] font-bold uppercase tracking-wide text-ink">
            Fade House
          </span>
          <span className="mt-1 block font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-goldtan">
            Barbers • Jayanagar
          </span>
        </span>
      )}
    </a>
  );
}
