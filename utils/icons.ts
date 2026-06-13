"use client";

import {
  BookOpen,
  Brain,
  Code,
  Cpu,
  Globe,
  Star,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Code,
  Brain,
  Terminal,
  Globe,
  BookOpen,
  Cpu,
  Star,
  Zap,
};

export function getIcon(name: string): LucideIcon {
  return icons[name] ?? BookOpen;
}
