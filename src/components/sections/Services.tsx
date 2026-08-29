"use client";

import { useEffect, useState } from "react";
import { X, ArrowRight, Check } from "lucide-react";
import { services } from "@/data/company";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = services.find((s) => s.id === activeId) ?? null;

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="services" className="relative bg-graphite-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze-400">Услуги</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl text-white sm:text-5xl text-balance">
            Все направления автосервиса в одном месте
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 3) * 90}>
              <button
                onClick={() => setActiveId(service.id)}
                className="group relative flex h-full w-full flex-col items-start rounded-md border border-graphite-700 bg-graphite-900 p-6 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-bronze-500/60 focus-ring"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-graphite-600 bg-graphite-800 text-bronze-400 transition-colors group-hover:border-bronze-500">
                  <ServiceIcon icon={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">
                  {service.shortDescription}
                </p>
                <span className="mt-5 flex items-center gap-1.5 text-sm font-medium text-bronze-400">
                  Подробнее
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-graphite-950/80 backdrop-blur-sm sm:items-center animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveId(null)}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-lg border border-graphite-700 bg-graphite-900 p-7 sm:rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Закрыть"
              onClick={() => setActiveId(null)}
              className="absolute right-5 top-5 text-steel-400 hover:text-white focus-ring"
            >
              <X size={22} />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-graphite-600 bg-graphite-800 text-bronze-400">
              <ServiceIcon icon={active.icon} className="h-6 w-6" />
            </div>
            <h3 id="service-modal-title" className="mt-5 font-display text-2xl text-white">
              {active.title}
            </h3>
            <p className="mt-2 text-sm text-steel-400">{active.shortDescription}</p>

            <div className="mt-6 readout-rule" />

            <ul className="mt-6 space-y-3">
              {active.works.map((work) => (
                <li key={work} className="flex items-start gap-3 text-sm text-steel-200">
                  <Check size={16} className="mt-0.5 shrink-0 text-bronze-400" />
                  {work}
                </li>
              ))}
            </ul>

            <a
              href="#booking"
              onClick={() => setActiveId(null)}
              className="mt-8 inline-flex w-full items-center justify-center rounded-sm bg-bronze-500 px-6 py-3.5 text-sm font-medium text-graphite-950 transition-colors hover:bg-bronze-400 focus-ring"
            >
              Записаться на «{active.title}»
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
