"use client";

import { Home, BookOpen, Library, Lightbulb, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "home", icon: Home, label: "Home" },
  { id: "audit", icon: BookOpen, label: "Audit" },
  { id: "library", icon: Library, label: "Library" },
  { id: "insights", icon: Lightbulb, label: "Insights" },
  { id: "settings", icon: Settings, label: "Settings" },
];

interface Props {
  active: string;
  onNavigate: (id: string) => void;
}

export default function BottomNav({ active, onNavigate }: Props) {
  return (
    <div
      className="flex-shrink-0 safe-bottom"
      style={{ background: "rgba(7,18,38,0.98)", borderTop: "1px solid rgba(212,167,59,0.15)", backdropFilter: "blur(16px)" }}
    >
      <div className="flex items-stretch">
        {TABS.map(({ id, icon: Icon, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 py-2 active:opacity-70 transition-opacity relative"
            >
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-b-full bg-gold" />
              )}
              <Icon size={21} className={cn(isActive ? "text-gold" : "text-steel-gray")} />
              <span className={cn("font-sans text-[9px] font-semibold tracking-wide", isActive ? "text-gold" : "text-steel-gray")}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
