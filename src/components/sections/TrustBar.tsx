import { ShieldCheck, Wrench, MapPin, Star } from "lucide-react";
import { company } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";

const ITEMS = [
  { icon: ShieldCheck, text: `Работаем с ${company.foundedYear} года` },
  { icon: Wrench, text: "Полный цикл автосервисных работ" },
  { icon: Star, text: `${company.rating.value} / 5 в ${company.rating.source}` },
  { icon: MapPin, text: `Находимся в ${company.city}` },
];

export function TrustBar() {
  return (
    <div className="relative border-y border-graphite-700 bg-graphite-900">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-4 sm:gap-6">
          {ITEMS.map((item, i) => (
            <Reveal key={item.text} delay={i * 80} className="flex items-center gap-3">
              <item.icon size={20} className="shrink-0 text-bronze-400" strokeWidth={1.6} />
              <span className="text-sm text-steel-300">{item.text}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
