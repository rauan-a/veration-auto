import { Star, MessageCircle } from "lucide-react";
import { company } from "@/data/company";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-graphite-950 pt-16 sm:pt-20"
    >
      {/* Фон-заглушка: замените на фотографию сервиса / автомобиля в высоком качестве */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero/hero-bg.svg"
          alt=""
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/80 to-graphite-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite-950/90 via-graphite-950/40 to-transparent" />
      </div>

      {/* signature scan-line sweep */}
      <div className="absolute inset-y-0 left-0 w-full overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 h-px w-1/3 bg-gradient-to-r from-transparent via-bronze-400/60 to-transparent animate-sweep" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 py-20">
        <p className="animate-fade-up font-mono text-xs tracking-[0.3em] text-bronze-400 uppercase">
          {company.city} · {company.country}
        </p>

        <h1
          className="animate-fade-up mt-4 font-display text-[13vw] leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl text-balance"
          style={{ animationDelay: "80ms" }}
        >
          VERATON AUTO
        </h1>

        <p
          className="animate-fade-up mt-5 max-w-xl font-display text-2xl sm:text-3xl text-steel-200"
          style={{ animationDelay: "160ms" }}
        >
          {company.tagline}
        </p>

        <p
          className="animate-fade-up mt-4 max-w-lg text-base sm:text-lg text-steel-300"
          style={{ animationDelay: "220ms" }}
        >
          {company.heroSubtitle}
        </p>

        <div
          className="animate-fade-up mt-9 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "300ms" }}
        >
          <a
            href="#booking"
            className="rounded-sm bg-bronze-500 px-7 py-3.5 text-sm font-medium tracking-wide text-graphite-950 transition-transform hover:scale-[1.03] hover:bg-bronze-400 focus-ring"
          >
            Записаться на сервис
          </a>
          <a
            href={`tel:${company.phones.mainTel}`}
            className="rounded-sm border border-steel-400/40 px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-colors hover:border-bronze-400 hover:text-bronze-300 focus-ring"
          >
            Позвонить
          </a>
          <a
            href={company.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-sm px-4 py-3.5 text-sm font-medium text-steel-200 transition-colors hover:text-bronze-300 focus-ring"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
        </div>

        <div
          className="animate-fade-up mt-14 flex flex-wrap gap-8 sm:gap-12"
          style={{ animationDelay: "380ms" }}
        >
          <div className="readout-frame">
            <div className="flex items-center gap-1.5 font-display text-3xl text-white">
              {company.rating.value}
              <Star size={20} className="fill-bronze-400 text-bronze-400" />
            </div>
            <p className="mt-1 font-mono text-xs text-steel-400">
              в {company.rating.source}
            </p>
          </div>
          <div className="readout-frame">
            <div className="font-display text-3xl text-white">{company.rating.count}</div>
            <p className="mt-1 font-mono text-xs text-steel-400">оценок</p>
          </div>
          <div className="readout-frame">
            <div className="font-display text-3xl text-white">с {company.foundedYear}</div>
            <p className="mt-1 font-mono text-xs text-steel-400">года на рынке</p>
          </div>
        </div>
      </div>
    </section>
  );
}
