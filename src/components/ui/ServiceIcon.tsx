import {
  Gauge,
  Cog,
  CircleDot,
  Disc3,
  Settings2,
  Hammer,
  Zap,
  CircleGauge,
  Crosshair,
  LucideIcon,
} from "lucide-react";
import type { ServiceItem } from "@/data/company";

const ICONS: Record<ServiceItem["icon"], LucideIcon> = {
  diagnostics: Gauge,
  engine: Cog,
  suspension: CircleDot,
  brakes: Disc3,
  gearbox: Settings2,
  body: Hammer,
  electric: Zap,
  tires: CircleGauge,
  alignment: Crosshair,
};

export function ServiceIcon({
  icon,
  className,
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
