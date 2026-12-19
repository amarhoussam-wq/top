import React from 'react';
import {
  BrainCircuit,
  Code2,
  ShieldCheck,
  Rocket,
  GraduationCap,
  Lightbulb,
  HeartHandshake,
  Trophy,
  Leaf,
  Globe,
  Smartphone,
  Sparkles,
  Palette,
  Video,
  Megaphone,
  Kanban,
  Mic,
  BookOpen,
  Wrench,
  Cpu,
  Users,
  Flag,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  BrainCircuit,
  Code2,
  ShieldCheck,
  Rocket,
  GraduationCap,
  Lightbulb,
  HeartHandshake,
  Trophy,
  Leaf,
  Globe,
  Smartphone,
  Sparkles,
  Palette,
  Video,
  Megaphone,
  Kanban,
  Mic,
  BookOpen,
  Wrench,
  Cpu,
  Users,
  Flag,
  Layers,
};

export type IconName = keyof typeof ICON_MAP;

export default function LucideIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}
