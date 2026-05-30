"use client";

import { ChevronLeft } from "lucide-react";
import StatusBar from "@/components/StatusBar";

interface Props {
  title: string;
  sub: string;
  onBack?: () => void;
}

export default function PlaceholderScreen({ title, sub, onBack }: Props) {
  return (
    <div className="flex flex-col h-full" style={{ background: "#0B1F3A" }}>
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-4" style={{ borderBottom: "1px solid rgba(212,167,59,0.12)" }}>
        {onBack && (
          <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 active:bg-white/10">
            <ChevronLeft size={20} className="text-ivory" />
          </button>
        )}
        <h1 className="font-playfair text-xl font-bold text-ivory">{title}</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-3">
        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
          <span className="text-2xl">🚧</span>
        </div>
        <p className="font-playfair text-xl font-bold text-ivory">{title}</p>
        <p className="font-sans text-steel-gray text-sm leading-relaxed">{sub}</p>
        <span className="inline-block mt-2 px-3 py-1.5 rounded-full border border-gold/30 text-gold text-xs font-sans font-semibold">
          Phase 2
        </span>
      </div>
    </div>
  );
}
