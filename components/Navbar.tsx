"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingCart, Menu, X, Cpu } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`glass rounded-premium flex items-center justify-between gap-4 px-4 sm:px-5 transition-all duration-300 ${
            scrolled ? "py-2.5 shadow-soft" : "py-3.5"
          }`}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-premium-sm bg-red text-black shadow-glow">
              <Cpu size={18} strokeWidth={2.4} className="text-black" />
            </span>
            <span className="font-display font-bold tracking-tight text-[1.05rem] leading-none">
              ADMIN<span className="text-red">PC</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 text-sm text-ink-muted hover:text-white transition-colors rounded-premium-sm hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              aria-label="Qidirish"
              onClick={() => setSearchOpen((s) => !s)}
              className="h-9 w-9 sm:h-10 sm:w-10 grid place-items-center rounded-premium-sm text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              <Search size={18} />
            </button>
            <button
              aria-label="Sevimlilar"
              className="h-9 w-9 sm:h-10 sm:w-10 grid place-items-center rounded-premium-sm text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              <Heart size={18} />
            </button>
            <button
              aria-label="Savat"
              className="relative h-9 w-9 sm:h-10 sm:w-10 grid place-items-center rounded-premium-sm text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              <ShoppingCart size={18} />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red text-[10px] font-bold text-white grid place-items-center">
                3
              </span>
            </button>
            <button className="hidden sm:inline-flex ml-1 items-center rounded-premium-sm bg-red px-4 py-2 text-sm font-semibold text-white shadow-glow hover:bg-red-glow transition-colors">
              Kirish
            </button>
            <button
              aria-label="Menyu"
              onClick={() => setOpen((s) => !s)}
              className="lg:hidden h-9 w-9 grid place-items-center rounded-premium-sm text-ink-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="glass rounded-premium mt-2 px-4 py-3 flex items-center gap-3">
                <Search size={18} className="text-ink-muted shrink-0" />
                <input
                  autoFocus
                  placeholder="Mahsulot qidirish: RTX 4070, klaviatura, monitor..."
                  className="w-full bg-transparent outline-none text-sm placeholder:text-ink-faint"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden lg:hidden"
            >
              <div className="glass rounded-premium mt-2 p-2 flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 text-sm text-ink-muted hover:text-white hover:bg-white/5 rounded-premium-sm transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button className="mt-1 mx-2 mb-1 rounded-premium-sm bg-red px-4 py-2.5 text-sm font-semibold text-white shadow-glow">
                  Kirish
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
