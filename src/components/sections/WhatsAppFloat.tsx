import { MessageCircle } from "lucide-react";
import { company } from "@/data/company";

export function WhatsAppFloat() {
  return (
    <a
      href={company.whatsapp.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в WhatsApp"
      className="fixed bottom-24 right-5 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-bronze-500 text-graphite-950 shadow-lg shadow-black/40 transition-transform hover:scale-105 sm:flex sm:bottom-6 focus-ring"
    >
      <MessageCircle size={26} />
    </a>
  );
}
