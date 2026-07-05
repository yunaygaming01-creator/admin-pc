"use client";

import { Cpu } from "lucide-react";

export default function ProductVisual({
  accent,
  category,
}: {
  accent: string;
  category: string;
}) {
  return (
    <div
      className={`relative h-40 sm:h-44 rounded-premium-sm overflow-hidden bg-base-elevated border border-white/5 bg-gradient-to-br ${accent}`}
    >
      {/* grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-14 w-14 place-items-center rounded-premium-sm glass shadow-soft">
          <Cpu size={24} className="text-white/80" />
        </span>
      </div>
      <span className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-wider text-white/60">
        {category.toUpperCase()}
      </span>
    </div>
  );
}
