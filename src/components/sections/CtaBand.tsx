import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-graphite-900 py-20">
      <div className="readout-rule absolute top-0 left-0 right-0" />
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl text-white sm:text-4xl text-balance">
            Автомобиль требует внимания?
          </h2>
          <p className="mt-3 text-steel-400">
            Запишитесь на диагностику или ремонт в Veraton Auto.
          </p>
        </Reveal>
        <Reveal delay={100} className="flex flex-wrap justify-center gap-4">
          <a
            href="#booking"
            className="rounded-sm bg-bronze-500 px-7 py-3.5 text-sm font-medium text-graphite-950 transition-transform hover:scale-[1.03] hover:bg-bronze-400 focus-ring"
          >
            Записаться на сервис
          </a>
          <a
            href={`tel:${company.phones.mainTel}`}
            className="rounded-sm border border-steel-400/40 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-bronze-400 hover:text-bronze-300 focus-ring"
          >
            Позвонить
          </a>
        </Reveal>
      </div>
      <div className="readout-rule absolute bottom-0 left-0 right-0" />
    </section>
  );
}
