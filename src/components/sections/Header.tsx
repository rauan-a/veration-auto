"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { company } from "@/data/company";

const NAV = [
  { label: "Главная", href: "#hero" },
  { label: "Услуги", href: "#services" },
  { label: "О компании", href: "#why-us" },
  { label: "Отзывы", href: "#rating" },
  { label: "Контакты", href: "#contacts" },
];

export function Header() {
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
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-graphite-950/90 backdrop-blur border-b border-graphite-700" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <a href="#hero" className="font-display text-xl sm:text-2xl tracking-[0.08em] text-white focus-ring">
            VERATON<span className="text-bronze-400"> AUTO</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-steel-300 hover:text-white transition-colors focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`tel:${company.phones.mainTel}`}
              className="flex items-center gap-2 text-sm text-steel-200 hover:text-bronze-400 transition-colors focus-ring"
            >
              <Phone size={16} className="text-bronze-400" />
              {company.phones.main}
            </a>
            <a
              href="#booking"
              className="rounded-sm bg-bronze-500 px-5 py-2.5 text-sm font-medium text-graphite-950 hover:bg-bronze-400 transition-colors focus-ring"
            >
              Записаться
            </a>
          </div>

          <button
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-white p-2 focus-ring"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-graphite-950 transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-8">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-graphite-800 py-4 text-lg text-steel-200 focus-ring animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${company.phones.mainTel}`}
            className="mt-6 flex items-center gap-2 text-steel-200 focus-ring"
          >
            <Phone size={18} className="text-bronze-400" />
            {company.phones.main}
          </a>
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-6 rounded-sm bg-bronze-500 px-5 py-3 text-center text-sm font-medium text-graphite-950 focus-ring"
          >
            Записаться
          </a>
        </nav>
      </div>
    </header>
  );
}
