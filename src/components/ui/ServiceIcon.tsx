import { Camera, Compass, Lightbulb, Megaphone, MessagesSquare, Palette, Sparkles, UserRound, type LucideProps } from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const icons = {
  compass: Compass,
  megaphone: Megaphone,
  messages: MessagesSquare,
  camera: Camera,
  palette: Palette,
  user: UserRound,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
} satisfies Record<ServiceIconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = icons[name] ?? Sparkles;
  return <Icon aria-hidden="true" {...props} />;
}
