"use client";

import { brands } from "@/lib/data";

export default function Brands() {
  const loop = [...brands, ...brands];

  return (
    <section className="py-14 sm:py-16 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-[11px] tracking-[0.2em] text-ink-faint mb-8">
          RASMIY HAMKOR BRENDLAR
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-base to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-base to-transparent z-10" />
        <div className="flex w-max animate-marquee gap-14 sm:gap-20 px-8">
          {loop.map((brand, i) => (
            <span
              key={i}
              className="font-display font-bold text-xl sm:text-2xl text-white/25 hover:text-red transition-colors whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
