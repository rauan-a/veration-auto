"use client";

import { useState } from "react";
import { galleryCategories } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function Gallery() {
  const [activeCat, setActiveCat] = useState(galleryCategories[0].id);
  const category = galleryCategories.find((c) => c.id === activeCat)!;

  return (
    <section id="gallery" className="relative bg-graphite-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze-400">Галерея</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl text-white sm:text-5xl text-balance">
            Сервис изнутри
          </h2>
          <p className="mt-3 max-w-xl text-sm text-steel-400">
            Фотографии-заглушки. Замените файлы в{" "}
            <code className="rounded bg-graphite-800 px-1.5 py-0.5 font-mono text-xs text-bronze-300">
              /public/images/gallery
            </code>{" "}
            на реальные фото сервиса.
          </p>
        </Reveal>

        <div className="mt-8 flex gap-2 overflow-x-auto scrollbar-thin pb-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`shrink-0 rounded-sm border px-4 py-2 text-sm transition-colors focus-ring ${
                activeCat === cat.id
                  ? "border-bronze-500 bg-bronze-500/10 text-bronze-300"
                  : "border-graphite-700 text-steel-400 hover:text-steel-200"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {category.images.map((src, i) => (
            <Reveal
              key={src}
              delay={i * 80}
              className={`group overflow-hidden rounded-md border border-graphite-700 ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <img
                src={src}
                alt={`${category.title} — Veraton Auto`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
