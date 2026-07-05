"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";

const tabs = ["Barchasi", "Gaming PC", "Monitors", "Mouse", "Keyboard", "Headset"];

export default function FeaturedProducts() {
  const [active, setActive] = useState("Barchasi");

  const filtered =
    active === "Barchasi"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <section id="products" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="// TAVSIYA ETILGAN"
            title="Eng ko'p sotilgan mahsulotlar"
            description="Sifat va narx nisbati bo'yicha tanlangan eng mashhur kompyuter va aksessuarlar."
          />
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active === tab
                    ? "bg-red text-white shadow-glow"
                    : "glass text-ink-muted hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
