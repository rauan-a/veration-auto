import { Phone, MessageCircle } from "lucide-react";
import { company } from "@/data/company";

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-graphite-700 bg-graphite-950/95 backdrop-blur sm:hidden">
      <a
        href={`tel:${company.phones.mainTel}`}
        className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-medium text-white focus-ring"
      >
        <Phone size={17} className="text-bronze-400" />
        Позвонить
      </a>
      <div className="w-px bg-graphite-700" />
      <a
        href={company.whatsapp.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-medium text-white focus-ring"
      >
        <MessageCircle size={17} className="text-bronze-400" />
        WhatsApp
      </a>
    </div>
  );
}
