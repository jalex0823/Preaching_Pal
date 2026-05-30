"use client";

import { ChevronLeft, Key, Info, Shield, Star } from "lucide-react";
import StatusBar from "@/components/StatusBar";

interface Props {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: Props) {
  const rows = [
    { icon: <Key size={18} className="text-gold" />, label: "API Key", sub: "Configure Gemini AI key", action: "Coming soon" },
    { icon: <Star size={18} className="text-gold" />, label: "Premium Features", sub: "Unlock PDF export, audio upload", action: "Phase 2" },
    { icon: <Shield size={18} className="text-spirit-blue" />, label: "Privacy & Data", sub: "Sermon data is never stored", action: "" },
    { icon: <Info size={18} className="text-steel-gray" />, label: "About Preaching Pal", sub: "v1.0 · Grounded in the Preaching Algorithm of Rev. Campbell & Rev. Daniels", action: "" },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: "#0B1F3A" }}>
      <StatusBar />
      <div className="flex items-center gap-3 px-4 pb-4" style={{ borderBottom: "1px solid rgba(212,167,59,0.12)" }}>
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 active:bg-white/10">
          <ChevronLeft size={20} className="text-ivory" />
        </button>
        <h1 className="font-playfair text-xl font-bold text-ivory">Settings</h1>
      </div>

      <div className="flex-1 scrollable px-4 pt-4 space-y-2 pb-8">
        {rows.map((row) => (
          <div key={row.label} className="card-navy px-4 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
              {row.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-sans font-semibold text-ivory text-sm">{row.label}</p>
              <p className="font-sans text-steel-gray text-xs mt-0.5 leading-snug">{row.sub}</p>
            </div>
            {row.action && (
              <span className="text-xs font-sans font-semibold text-steel-gray bg-white/5 px-2 py-1 rounded-lg flex-shrink-0">
                {row.action}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
