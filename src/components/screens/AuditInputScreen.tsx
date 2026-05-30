"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Key, Eye, EyeOff, CheckCircle, Upload } from "lucide-react";
import StatusBar from "@/components/StatusBar";

interface Props {
  onBack: () => void;
  onAnalyze: (text: string, apiKey: string, title: string) => void;
  loading: boolean;
}

function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const steps = ["Input", "Analyze", "Results"];
  return (
    <div className="flex items-center justify-center gap-0 px-4 py-3">
      {steps.map((label, i) => {
        const num = i + 1;
        const active = num === step;
        const done = num < step;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-sans transition-colors ${
                done ? "bg-gold text-navy" : active ? "bg-gold text-navy" : "bg-white/10 text-steel-gray"
              }`}>
                {done ? <CheckCircle size={14} /> : num}
              </div>
              <span className={`text-[9px] font-sans font-semibold tracking-wide ${
                active ? "text-gold" : done ? "text-gold/60" : "text-steel-gray"
              }`}>{label}</span>
            </div>
            {i < 2 && (
              <div className={`w-12 h-px mx-1 mb-4 ${
                done ? "bg-gold/60" : "bg-white/10"
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function AuditInputScreen({ onBack, onAnalyze, loading }: Props) {
  const [sermonText, setSermonText] = useState("");
  const [sermonTitle, setSermonTitle] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [showKeySection, setShowKeySection] = useState(false);

  const charCount = sermonText.length;
  const canAnalyze = sermonText.trim().length > 50 && !loading;

  return (
    <div className="flex flex-col h-full" style={{ background: "linear-gradient(180deg, #061528 0%, #0B1F3A 100%)" }}>
      <StatusBar />
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-1 pb-2 flex-shrink-0">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-xl active:opacity-70" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <ChevronLeft size={20} color="#F6F1E8" />
        </button>
        <h1 className="font-playfair text-xl font-bold text-white flex-1">New Sermon Audit</h1>
      </div>

      {/* Progress stepper */}
      <div className="flex-shrink-0">
        <Stepper step={loading ? 2 : 1} />
      </div>

      {/* Body */}
      <div className="flex-1 scrollable px-4 pt-2 pb-4 space-y-4">

        {/* Intro */}
        <div>
          <h2 className="font-playfair font-bold text-white" style={{ fontSize: 22 }}>Let&apos;s analyze</h2>
          <h2 className="font-playfair font-bold" style={{ fontSize: 22, color: "#D4A73B" }}>your message</h2>
          <p className="font-sans text-xs mt-1" style={{ color: "#C8D0DA" }}>Paste your sermon text below or type it directly.</p>
        </div>

        {/* Sermon title — ivory input */}
        <input
          type="text"
          className="w-full rounded-xl px-4 py-3 font-sans text-sm focus:outline-none"
          style={{ background: "#F6F1E8", border: "1px solid rgba(212,167,59,0.4)", color: "#0B1F3A", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
          placeholder="Sermon title (optional)"
          value={sermonTitle}
          onChange={(e) => setSermonTitle(e.target.value)}
        />

        {/* Sermon text — ivory textarea */}
        <div className="relative">
          <textarea
            className="w-full rounded-xl px-4 py-3 font-sans text-sm focus:outline-none resize-none"
            style={{ background: "#F6F1E8", border: "1px solid rgba(212,167,59,0.4)", color: "#0B1F3A", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
            rows={10}
            placeholder="Paste or type your sermon text here..."
            value={sermonText}
            onChange={(e) => setSermonText(e.target.value)}
          />
          <span className="absolute bottom-3 right-3 font-sans text-[10px] font-semibold" style={{ color: "#6B7280" }}>
            {charCount.toLocaleString()} / 50,000
          </span>
        </div>

        {/* Tips — ivory card */}
        <div className="card-ivory px-4 py-3 space-y-1.5">
          <p className="font-sans text-xs font-bold mb-2" style={{ color: "#0B1F3A" }}>Tips for best results:</p>
          {[
            "Include your full sermon content",
            "Add scripture references (e.g. John 3:16)",
            "Include introduction and conclusion",
          ].map((tip) => (
            <div key={tip} className="flex items-center gap-2">
              <CheckCircle size={13} color="#2FA866" className="flex-shrink-0" />
              <span className="font-sans text-xs" style={{ color: "#0B1F3A" }}>{tip}</span>
            </div>
          ))}
        </div>

        {/* AI key toggle */}
        <div>
          <button
            onClick={() => setShowKeySection((v) => !v)}
            className="flex items-center gap-2 text-xs font-sans font-semibold"
            style={{ color: "#3FA9F5" }}
          >
            <Key size={12} />
            {showKeySection ? "Hide" : "Add"} Gemini API Key for AI Enrichment
          </button>
          {showKeySection && (
            <div className="mt-2 space-y-1.5">
              <div className="flex gap-2">
                <input
                  type={showKey ? "text" : "password"}
                  className="flex-1 rounded-xl px-4 py-3 font-sans text-sm focus:outline-none"
                  style={{ background: "#F6F1E8", border: "1px solid rgba(212,167,59,0.4)", color: "#0B1F3A" }}
                  placeholder="AIza..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <button onClick={() => setShowKey((v) => !v)}
                  className="w-11 h-11 flex items-center justify-center rounded-xl"
                  style={{ background: "#F6F1E8", border: "1px solid rgba(212,167,59,0.4)" }}>
                  {showKey ? <EyeOff size={16} color="#6B7280" /> : <Eye size={16} color="#6B7280" />}
                </button>
              </div>
              <p className="font-sans text-[10px]" style={{ color: "#C8D0DA" }}>Free key from aistudio.google.com — never stored.</p>
            </div>
          )}
        </div>

      </div>

      {/* Actions */}
      <div className="px-4 pb-8 pt-3 space-y-2.5 flex-shrink-0" style={{ borderTop: "1px solid rgba(212,167,59,0.15)" }}>
        <button
          onClick={() => onAnalyze(sermonText, apiKey, sermonTitle)}
          disabled={!canAnalyze}
          className="w-full py-4 rounded-2xl font-sans font-bold text-base flex items-center justify-center gap-2 disabled:opacity-35"
          style={{
            background: canAnalyze
              ? "linear-gradient(135deg, #F4C85A 0%, #D4A73B 50%, #C89224 100%)"
              : "rgba(255,255,255,0.08)",
            color: canAnalyze ? "#0B1F3A" : "#C8D0DA",
            boxShadow: canAnalyze ? "0 4px 16px rgba(212,167,59,0.4)" : "none",
          }}
        >
          {loading ? (
            <><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>Analyzing Sermon…</>
          ) : (
            <>Analyze Sermon <ChevronRight size={18} /></>
          )}
        </button>
        <button
          disabled
          className="w-full py-3 rounded-2xl font-sans font-semibold text-sm flex items-center justify-center gap-2 opacity-40"
          style={{ border: "1px solid rgba(212,167,59,0.35)", color: "#F6F1E8" }}
        >
          <Upload size={15} /> Upload Document (Coming Soon)
        </button>
      </div>
    </div>
  );
}
