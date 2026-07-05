"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}
    >
      <span className="font-mono text-[11px] tracking-[0.2em] text-red">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl xl:text-4xl tracking-tight text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
