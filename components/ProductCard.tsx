"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product, formatSom } from "@/lib/data";
import ProductVisual from "./ProductVisual";

const badgeStyles: Record<NonNullable<Product["badge"]>, string> = {
  sale: "bg-red text-white",
  new: "bg-ok text-black",
  hot: "bg-white text-black",
};

const badgeLabel: Record<NonNullable<Product["badge"]>, string> = {
  sale: "CHEGIRMA",
  new: "YANGI",
  hot: "TOP",
};

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const [wishlisted, setWishlisted] = useState(false);
  const discount =
    product.oldPrice &&
    Math.round(100 - (product.price / product.oldPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
      className="rgb-edge group relative glass rounded-premium p-4 sm:p-5 flex flex-col hover:-translate-y-1.5 hover:shadow-soft-lg transition-all duration-300"
    >
      <div className="relative">
        <ProductVisual accent={product.accent} category={product.category} />

        {product.badge && (
          <span
            className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide ${
              badgeStyles[product.badge]
            }`}
          >
            {product.badge === "sale" && discount
              ? `-${discount}%`
              : badgeLabel[product.badge]}
          </span>
        )}

        <button
          aria-label="Sevimlilarga qo'shish"
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-2.5 right-2.5 grid h-8 w-8 place-items-center rounded-full glass hover:bg-white/15 transition-colors"
        >
          <Heart
            size={15}
            className={wishlisted ? "fill-red text-red" : "text-white"}
          />
        </button>
      </div>

      <div className="mt-4 flex-1 flex flex-col">
        <div className="flex items-center gap-1 text-red">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.round(product.rating)
                  ? "fill-red text-red"
                  : "text-ink-faint"
              }
            />
          ))}
          <span className="ml-1 font-mono text-[11px] text-ink-faint">
            {product.rating}
          </span>
        </div>

        <h3 className="mt-2 text-[15px] font-semibold leading-snug line-clamp-2">
          {product.name}
        </h3>
        <p className="mt-1 font-mono text-[11px] text-ink-faint">
          {product.spec}
        </p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-tabular font-bold text-lg leading-none">
              {formatSom(product.price)}
            </p>
            {product.oldPrice && (
              <p className="font-tabular mt-1 text-xs text-ink-faint line-through">
                {formatSom(product.oldPrice)}
              </p>
            )}
          </div>
          <button
            aria-label="Savatga qo'shish"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-premium-sm bg-red text-white shadow-glow hover:bg-red-glow transition-colors"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
