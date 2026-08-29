import { whyUs } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-graphite-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze-400">
            Почему Veraton Auto
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl text-white sm:text-5xl text-balance">
            Сервис, которому доверяют в Актау
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 90} className="flex gap-5">
              <span className="font-mono text-sm text-bronze-400 pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
