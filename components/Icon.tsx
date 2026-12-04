import {
  Building2, Users, KeyRound, MessagesSquare, Wrench, Cpu, ScanLine, Construction,
  Ticket, MonitorCog, Network, LifeBuoy, Gauge, Sparkles, Circle,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const icons: Record<string, ComponentType<LucideProps>> = {
  Building2, Users, KeyRound, MessagesSquare, Wrench, Cpu, ScanLine, Construction,
  Ticket, MonitorCog, Network, LifeBuoy, Gauge, Sparkles,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name] ?? Circle;
  return <Cmp aria-hidden="true" {...props} />;
}
