import { MapPin, Phone, Instagram, MessageCircle, Navigation } from "lucide-react";
import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

export function Contacts() {
  return (
    <section id="contacts" className="relative bg-graphite-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze-400">Контакты</p>
          <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">{company.name}</h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal delay={80} className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin size={20} className="mt-0.5 shrink-0 text-bronze-400" />
              <div>
                <p className="text-white">{company.address}</p>
                <p className="text-sm text-steel-400">{company.country}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone size={20} className="mt-0.5 shrink-0 text-bronze-400" />
              <div className="space-y-1">
                <a href={`tel:${company.phones.mainTel}`} className="block text-white hover:text-bronze-300 focus-ring">
                  {company.phones.main}
                </a>
                {company.phones.additional.map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="block text-sm text-steel-400 hover:text-bronze-300 focus-ring"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Instagram size={20} className="mt-0.5 shrink-0 text-bronze-400" />
              <a
                href={company.instagram.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-bronze-300 focus-ring"
              >
                {company.instagram.handle}
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href={`tel:${company.phones.mainTel}`}
                className="rounded-sm bg-bronze-500 px-5 py-3 text-sm font-medium text-graphite-950 hover:bg-bronze-400 transition-colors focus-ring"
              >
                Позвонить
              </a>
              <a
                href={company.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-sm border border-steel-400/40 px-5 py-3 text-sm font-medium text-white hover:border-bronze-400 hover:text-bronze-300 transition-colors focus-ring"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href={company.instagram.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-sm border border-steel-400/40 px-5 py-3 text-sm font-medium text-white hover:border-bronze-400 hover:text-bronze-300 transition-colors focus-ring"
              >
                <Instagram size={16} />
                Instagram
              </a>
              <a
                href={company.map.directionsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-sm border border-steel-400/40 px-5 py-3 text-sm font-medium text-white hover:border-bronze-400 hover:text-bronze-300 transition-colors focus-ring"
              >
                <Navigation size={16} />
                Построить маршрут
              </a>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <MapEmbed />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-md border border-graphite-700">
      <iframe
        title={`Карта — ${company.name}, ${company.address}`}
        src={`https://maps.google.com/maps?q=${company.map.lat},${company.map.lng}&z=15&output=embed`}
        className="h-72 w-full sm:h-full sm:min-h-[320px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
