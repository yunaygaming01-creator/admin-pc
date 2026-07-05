"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Monitor,
  MemoryStick,
  ScanLine,
  Mouse,
  Keyboard,
  Headphones,
  Laptop,
  ArrowUpRight,
} from "lucide-react";
import { categories } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const iconMap = {
  Cpu,
  Monitor,
  MemoryStick,
  ScanLine,
  Mouse,
  Keyboard,
  Headphones,
  Laptop,
};

export default function Categories() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="// KATEGORIYALAR"
          title="Kerakli bo'limni tanlang"
          description="Gaming kompyuterlardan tortib mayda aksessuarlargacha — hammasi tartibli va tayyor."
        />

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap];
            return (
              <motion.a
                key={cat.id}
                href="#products"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
                className="group glass rounded-premium p-5 flex flex-col justify-between gap-8 hover:bg-white/[0.07] hover:border-border-strong transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-premium-sm bg-red/10 text-red group-hover:bg-red group-hover:text-white transition-colors duration-300">
                    <Icon size={20} />
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-ink-faint group-hover:text-red transition-colors"
                  />
                </div>
                <div>
                  <p className="font-semibold text-[15px]">{cat.name}</p>
                  <p className="font-mono text-[11px] text-ink-faint mt-1">
                    {cat.count} mahsulot
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
