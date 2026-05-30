"use client";

import Image from "next/image";
import { Bell, Menu, BookOpen, Library, Sparkles, Mic2, Shield, Settings, ChevronRight } from "lucide-react";
import StatusBar from "@/components/StatusBar";

const TILES = [
  { id: "audit",    Icon: BookOpen, label: "New Sermon\nAudit",      iconColor: "#0B1F3A", bg: "#D4A73B" },
  { id: "library",  Icon: Library,  label: "Sermon\nLibrary",        iconColor: "#0B1F3A", bg: "#3FA9F5" },
  { id: "ai",       Icon: Sparkles, label: "AI Recom-\nmendations",  iconColor: "#0B1F3A", bg: "#3FA9F5" },
  { id: "cadence",  Icon: Mic2,     label: "Cadence\nAnalysis",      iconColor: "#0B1F3A", bg: "#D4A73B" },
  { id: "plank",    Icon: Shield,   label: "Plank\nIntegrity",       iconColor: "#0B1F3A", bg: "#D4A73B" },
  { id: "settings", Icon: Settings, label: "Settings",               iconColor: "#0B1F3A", bg: "#C8D0DA" },
];

interface Props {
  onNavigate: (id: string) => void;
  recentAudit?: { title: string; date: string; score: number } | null;
}

export default function HomeScreen({ onNavigate, recentAudit }: Props) {
  return (
    <div className="flex flex-col h-full" style={{ background: "linear-gradient(180deg, #061528 0%, #0B1F3A 100%)" }}>
      <StatusBar />

      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pb-2 flex-shrink-0">
        <button className="w-9 h-9 flex items-center justify-center rounded-xl active:bg-white/10" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <Menu size={20} color="#F6F1E8" />
        </button>
        <Image src="/images/icon_no_title.png" alt="Preaching Pal" width={48} height={48} style={{ objectFit: "contain" }} />
        <button className="w-9 h-9 flex items-center justify-center rounded-xl relative active:bg-white/10" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <Bell size={20} color="#F6F1E8" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#D4A73B" }} />
        </button>
      </div>

      {/* Welcome */}
      <div className="px-5 pb-3 flex-shrink-0">
        <h1 className="font-playfair font-bold text-white" style={{ fontSize: 24, lineHeight: 1.25 }}>
          Welcome, <span style={{ color: "#D4A73B" }}>Pastor!</span>
        </h1>
        <p className="font-sans text-sm mt-0.5" style={{ color: "#C8D0DA" }}>Your AI Homiletics Companion</p>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 scrollable px-4 pb-4 space-y-4">

        {/* Gold-bordered CTA card */}
        <div className="rounded-2xl p-4 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #0F2848 0%, #0B1F3A 100%)", border: "1px solid #D4A73B", boxShadow: "0 4px 20px rgba(212,167,59,0.15)" }}>
          <div className="absolute -right-4 -top-4 w-28 h-28 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #D4A73B, transparent)" }} />
          <p className="font-playfair font-bold text-white text-base mb-0.5">Strengthen Your Message</p>
          <p className="font-sans text-xs mb-3" style={{ color: "#C8D0DA" }}>Run a full sermon audit powered by the Preaching Algorithm.</p>
          <button
            onClick={() => onNavigate("audit")}
            className="btn-gold flex items-center gap-2 px-5 py-2.5 font-sans font-bold text-navy text-sm active:opacity-80"
            style={{ display: "inline-flex" }}
          >
            New Sermon Audit <ChevronRight size={15} />
          </button>
        </div>

        {/* 3×2 ivory tile grid */}
        <div>
          <p className="font-sans text-[10px] font-semibold uppercase tracking-widest mb-2.5 px-0.5" style={{ color: "#C8D0DA" }}>Quick Access</p>
          <div className="grid grid-cols-3 gap-2.5">
            {TILES.map(({ id, Icon, label, iconColor, bg }) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className="card-ivory flex flex-col items-center gap-2 py-3.5 px-2 active:scale-95 transition-transform"
                style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.14)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                  <Icon size={20} color={iconColor} />
                </div>
                <span className="font-sans text-navy text-[10px] font-bold text-center leading-tight whitespace-pre-line">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Audit */}
        <div>
          <p className="font-sans text-[10px] font-semibold uppercase tracking-widest mb-2 px-0.5" style={{ color: "#C8D0DA" }}>Recent Audit</p>
          {recentAudit ? (
            <button
              onClick={() => onNavigate("report")}
              className="card-ivory w-full px-4 py-3.5 flex items-center gap-3 active:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#D4A73B22", border: "1px solid #D4A73B44" }}>
                <BookOpen size={18} color="#D4A73B" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="font-sans font-bold text-navy text-sm truncate">{recentAudit.title}</p>
                <p className="font-sans text-xs mt-0.5" style={{ color: "#6B7280" }}>{recentAudit.date} · Score: <span style={{ color: "#2FA866", fontWeight: 700 }}>{recentAudit.score}</span></p>
              </div>
              <ChevronRight size={16} color="#0B1F3A" className="flex-shrink-0 opacity-40" />
            </button>
          ) : (
            <div className="rounded-2xl px-4 py-5 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(212,167,59,0.3)" }}>
              <p className="font-sans text-xs" style={{ color: "#C8D0DA" }}>No audits yet. Tap &ldquo;New Sermon Audit&rdquo; to begin.</p>
            </div>
          )}
        </div>

        {/* Scripture footer */}
        <div className="rounded-2xl px-4 py-4 text-center" style={{ background: "rgba(212,167,59,0.08)", border: "1px solid rgba(212,167,59,0.25)" }}>
          <p className="font-playfair text-white text-xs italic leading-relaxed">
            &ldquo;Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.&rdquo;
          </p>
          <p className="font-sans text-[10px] font-semibold mt-2 tracking-widest uppercase" style={{ color: "#D4A73B" }}>2 Timothy 2:15</p>
        </div>

      </div>
    </div>
  );
}
