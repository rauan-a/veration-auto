import { company } from "@/data/company";

const NAV = [
  { label: "Услуги", href: "#services" },
  { label: "О компании", href: "#why-us" },
  { label: "Отзывы", href: "#rating" },
  { label: "Контакты", href: "#contacts" },
];

export function Footer() {
  return (
    <footer className="border-t border-graphite-800 bg-graphite-950 pb-24 pt-16 sm:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div>
            <p className="font-display text-xl tracking-[0.08em] text-white">
              VERATON<span className="text-bronze-400"> AUTO</span>
            </p>
            <p className="mt-2 text-sm text-steel-400">
              Автосервис в {company.city}
            </p>
            <p className="mt-4 text-sm text-steel-400">{company.address}</p>
            <a
              href={`tel:${company.phones.mainTel}`}
              className="mt-1 block text-sm text-steel-300 hover:text-bronze-300 focus-ring"
            >
              {company.phones.main}
            </a>
            <a
              href={company.instagram.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm text-steel-300 hover:text-bronze-300 focus-ring"
            >
              Instagram {company.instagram.handle}
            </a>
          </div>

          <nav className="flex flex-col gap-2 sm:items-end">
            <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-steel-500">
              Навигация
            </p>
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-steel-400 hover:text-bronze-300 focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="readout-rule mt-12" />

        <p className="mt-6 text-xs text-steel-600">
          © {new Date().getFullYear()} {company.name}. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
