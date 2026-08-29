import { Star, ExternalLink } from "lucide-react";
import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

// ЗАГЛУШКА: замените на реальные отзывы клиентов, когда они будут собраны.
const PLACEHOLDER_REVIEWS = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
];

export function Rating() {
  return (
    <section id="rating" className="relative bg-graphite-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze-400">
            Отзывы и рейтинг
          </p>
          <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">
            Нам доверяют автовладельцы {company.city}
          </h2>

          <div className="readout-frame mt-12">
            <div className="font-display text-7xl text-white sm:text-8xl">
              {company.rating.value}
            </div>
            <div className="mt-3 flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={22}
                  className={
                    i < Math.round(company.rating.value)
                      ? "fill-bronze-400 text-bronze-400"
                      : "text-graphite-600"
                  }
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-sm text-steel-400">
              {company.rating.count} оценок в {company.rating.source}
            </p>
          </div>

          <a
            href={company.rating.link2gis}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2 rounded-sm border border-steel-400/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-bronze-400 hover:text-bronze-300 focus-ring"
          >
            Смотреть отзывы в 2ГИС
            <ExternalLink size={15} />
          </a>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {PLACEHOLDER_REVIEWS.map((review, i) => (
            <Reveal
              key={review.id}
              delay={i * 90}
              className="rounded-md border border-dashed border-graphite-600 bg-graphite-900/60 p-6"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} className="fill-graphite-600 text-graphite-600" />
                ))}
              </div>
              <p className="mt-4 text-sm text-steel-500">
                Место для реального отзыва клиента. Замените этот текст после
                публикации на сайте.
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-wide text-steel-600">
                Заглушка — требует замены
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
