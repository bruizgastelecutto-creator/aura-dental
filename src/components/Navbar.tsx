"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(10,54,64,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-px flex items-center justify-between py-4 lg:py-5">
        <a href="#inicio" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-petrol-800 text-white transition-transform duration-300 group-hover:scale-105">
            <Sparkles size={18} strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-petrol-900">
            Aura Dental
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-700 transition-colors hover:text-petrol-800"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-petrol-800 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:bg-petrol-700 hover:shadow-soft"
          >
            Reservar Turno
          </a>
        </div>

        <button
          type="button"
          aria-label="Abrir menú"
          className="flex h-10 w-10 items-center justify-center rounded-full text-petrol-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-white/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-mist-100 hover:text-petrol-800"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-petrol-800 px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Reservar Turno
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
