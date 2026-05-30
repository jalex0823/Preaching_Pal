"use client";

import { useState } from "react";
import {
  ChevronLeft, CheckCircle, XCircle, AlertTriangle,
  Wind, BookOpen, Scale, Mic2, Flame, Anchor,
  Lightbulb, Sparkles, ChevronDown, ChevronUp, Share2, ChevronRight,
} from "lucide-react";
import { AuditReport } from "@/lib/auditEngine";
import ReactMarkdown from "react-markdown";
import StatusBar from "@/components/StatusBar";

interface Props {
  report: AuditReport;
  sermonTitle: string;
  enrichment: string;
  enrichmentLoading: boolean;
  onBack: () => void;
  onEnrich: () => void;
}

function StatusPill({ pass, label }: { pass: boolean; label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-sans"
      style={{ background: pass ? "rgba(47,168,102,0.12)" : "rgba(229,167,47,0.12)", color: pass ? "#2FA866" : "#E5A72F" }}>
      {pass ? <CheckCircle size={11} /> : <XCircle size={11} />}
      {label ?? (pass ? "Pass" : "Fail")}
    </span>
  );
}


function Section({ icon, title, children, defaultOpen = true }: { icon: React.ReactNode; title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card-ivory overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3.5"
        style={{ borderBottom: open ? "1px solid rgba(212,167,59,0.15)" : "none" }}
      >
        <div className="flex items-center gap-2.5">
          {icon}
          <span className="font-sans font-bold text-navy text-sm">{title}</span>
        </div>
        {open
          ? <ChevronUp size={16} color="#0B1F3A" opacity={0.35} />
          : <ChevronDown size={16} color="#0B1F3A" opacity={0.35} />}
      </button>
      {open && <div className="px-4 pb-4 pt-3">{children}</div>}
    </div>
  );
}

function GyroCompass() {
  return (
    <div className="flex flex-col items-center py-1">
      <svg viewBox="0 0 160 160" className="w-52 h-52">
        <circle cx="80" cy="80" r="70" stroke="rgba(212,167,59,0.4)" strokeWidth="1.5" fill="none" />
        <circle cx="80" cy="80" r="48" stroke="rgba(212,167,59,0.2)" strokeWidth="1" fill="none" />
        <circle cx="80" cy="80" r="26" stroke="rgba(63,169,245,0.3)" strokeWidth="1" fill="none" />
        <line x1="80" y1="10" x2="80" y2="150" stroke="rgba(11,31,58,0.12)" strokeWidth="1"/>
        <line x1="10" y1="80" x2="150" y2="80" stroke="rgba(11,31,58,0.12)" strokeWidth="1"/>
        <polygon points="80,12 76,22 80,20 84,22" fill="#D4A73B"/>
        <polygon points="80,148 76,138 80,140 84,138" fill="#D4A73B" opacity="0.45"/>
        <polygon points="12,80 22,76 20,80 22,84" fill="#D4A73B" opacity="0.45"/>
        <polygon points="148,80 138,76 140,80 138,84" fill="#D4A73B" opacity="0.45"/>
        <polygon points="80,32 108,80 80,128 52,80" fill="rgba(63,169,245,0.18)" stroke="#3FA9F5" strokeWidth="1.2"/>
        <circle cx="80" cy="80" r="5" fill="#D4A73B"/>
        <circle cx="80" cy="80" r="2.5" fill="#F6F1E8"/>
        <text x="80" y="7" textAnchor="middle" fill="#0B1F3A" fontSize="8" fontFamily="sans-serif" fontWeight="600">Denominational</text>
        <text x="80" y="159" textAnchor="middle" fill="#0B1F3A" fontSize="8" fontFamily="sans-serif" fontWeight="600">Political</text>
        <text x="4" y="83" textAnchor="start" fill="#0B1F3A" fontSize="8" fontFamily="sans-serif" fontWeight="600">Familial</text>
        <text x="156" y="83" textAnchor="end" fill="#0B1F3A" fontSize="8" fontFamily="sans-serif" fontWeight="600">Institutional</text>
        <text x="80" y="17" textAnchor="middle" fill="#2FA866" fontSize="7" fontFamily="sans-serif">Balanced</text>
        <text x="80" y="152" textAnchor="middle" fill="#2FA866" fontSize="7" fontFamily="sans-serif">Balanced</text>
        <text x="6" y="76" textAnchor="start" fill="#2FA866" fontSize="7" fontFamily="sans-serif">Balanced</text>
        <text x="154" y="76" textAnchor="end" fill="#2FA866" fontSize="7" fontFamily="sans-serif">Balanced</text>
      </svg>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const stroke = score >= 65 ? "#2FA866" : score >= 45 ? "#E5A72F" : "#ef4444";
  const label = score >= 80 ? "Strong Message" : score >= 65 ? "Good Foundation" : score >= 45 ? "Needs Work" : "Needs Attention";
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: 152, height: 152 }}>
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
          <circle cx="60" cy="60" r={r} stroke="rgba(11,31,58,0.08)" strokeWidth="10" fill="none" />
          <circle cx="60" cy="60" r={r} stroke={stroke} strokeWidth="10" fill="none"
            strokeDasharray={`${(score / 100) * circ} ${circ}`} strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-playfair font-bold leading-none" style={{ fontSize: 44, color: "#0B1F3A" }}>{score}</span>
          <span className="font-sans text-[10px] font-semibold" style={{ color: "#6B7280" }}>/100</span>
        </div>
      </div>
      <span className="font-sans text-sm font-bold" style={{ color: stroke }}>{label}</span>
    </div>
  );
}

export default function AuditReportScreen({ report, sermonTitle, enrichment, enrichmentLoading, onBack, onEnrich }: Props) {
  const [view, setView] = useState<"overview" | "full">("overview");

  const passedPlanks = report.planks.filter((p) => p.pass).length;
  const overallScore = Math.round(
    ((passedPlanks / 3) * 35) +
    (report.startingPointPass ? 20 : 0) +
    (report.inquiryOfSubmission ? 15 : 0) +
    (report.balanceScore === "High" ? 15 : report.balanceScore === "Medium" ? 8 : 0) +
    (report.climaxAuthenticity === "Power (Spirit)" ? 15 : report.climaxAuthenticity === "Unclear" ? 7 : 0)
  );
  const christScore = Math.round(
    (report.planks[1].pass ? 50 : 0) +
    (report.planks[0].pass ? 25 : 0) +
    (report.planks[2].pass ? 25 : 0)
  );
  const balanceNum = report.balanceScore === "High" ? 80 : report.balanceScore === "Medium" ? 60 : 35;
  const ventNum = Math.min(100, Math.round((report.ventilationRatio / 3) * 100));
  const climaxNum = report.climaxAuthenticity === "Power (Spirit)" ? 85 : report.climaxAuthenticity === "Unclear" ? 55 : 30;
  const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const METRICS = [
    { label: "Christ Visibility", value: christScore, unit: "", sub: christScore >= 75 ? "Excellent" : christScore >= 50 ? "Good" : "Needs Work", color: "#D4A73B" },
    { label: "Balance Score",     value: balanceNum,  unit: "", sub: report.balanceScore,  color: "#D4A73B" },
    { label: "Ventilation Ratio", value: ventNum,     unit: "%", sub: report.ventilationWarning ? "Needs Air" : "Good",  color: "#3FA9F5" },
    { label: "Climax Auth.",      value: climaxNum,   unit: "", sub: report.climaxAuthenticity === "Power (Spirit)" ? "Powerful" : "Review", color: report.climaxAuthenticity === "Power (Spirit)" ? "#10b981" : "#f59e0b" },
  ];

  if (view === "overview") {
    return (
      <div className="flex flex-col h-full" style={{ background: "linear-gradient(180deg, #061528 0%, #0B1F3A 100%)" }}>
        <StatusBar />
        {/* Header */}
        <div className="flex items-center gap-3 px-4 pb-3 flex-shrink-0">
          <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-xl active:opacity-70" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <ChevronLeft size={20} color="#F6F1E8" />
          </button>
          <h1 className="font-playfair text-xl font-bold text-white flex-1">Audit Results</h1>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <Share2 size={18} color="#F6F1E8" />
          </button>
        </div>

        <div className="flex-1 scrollable px-4 pb-8 space-y-4">
          {/* Sermon meta — ivory card */}
          <div className="card-ivory px-4 py-3 flex items-center justify-between">
            <div className="min-w-0">
              <p className="font-playfair font-bold text-navy text-base truncate">{sermonTitle || "Untitled Sermon"}</p>
              <p className="font-sans text-xs mt-0.5" style={{ color: "#6B7280" }}>{today} · {report.wordCount.toLocaleString()} words</p>
            </div>
            <button className="font-sans text-xs font-bold ml-3 flex-shrink-0" style={{ color: "#3FA9F5" }}>Edit</button>
          </div>

          {/* Score ring — ivory card */}
          <div className="card-ivory py-6 flex flex-col items-center gap-1">
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: "#6B7280" }}>Overall Score</p>
            <ScoreRing score={overallScore} />
          </div>

          {/* 2×2 metric grid — ivory cards */}
          <div className="grid grid-cols-2 gap-3">
            {METRICS.map(({ label, value, unit, sub, color }) => (
              <div key={label} className="card-ivory px-4 py-3.5 flex flex-col gap-1">
                <p className="font-sans text-[10px] font-bold uppercase tracking-wide" style={{ color: "#6B7280" }}>{label}</p>
                <p className="font-playfair font-bold leading-none" style={{ fontSize: 28, color }}>
                  {value}{unit}
                </p>
                <p className="font-sans text-xs font-bold" style={{ color }}>{sub}</p>
              </div>
            ))}
          </div>

          {/* Summary — ivory card with colored border */}
          <div className="card-ivory px-4 py-3.5" style={{
            borderLeft: `4px solid ${report.balanceScore === "High" && report.startingPointPass ? "#2FA866" : "#E5A72F"}`
          }}>
            <p className="font-sans text-xs text-navy leading-relaxed">{report.overallSummary}</p>
          </div>

          {/* CTA */}
          <button
            onClick={() => setView("full")}
            className="w-full py-4 rounded-2xl font-sans font-bold text-navy text-base flex items-center justify-center gap-2 active:opacity-80"
            style={{ background: "linear-gradient(135deg, #F4C85A 0%, #D4A73B 50%, #C89224 100%)", boxShadow: "0 4px 20px rgba(212,167,59,0.4)" }}
          >
            View Full Report <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "linear-gradient(180deg, #061528 0%, #0B1F3A 100%)" }}>
      <StatusBar />
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pb-3 flex-shrink-0">
        <button onClick={() => setView("overview")} className="w-9 h-9 flex items-center justify-center rounded-xl active:opacity-70" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
          <ChevronLeft size={20} color="#F6F1E8" />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="font-playfair text-lg font-bold text-white truncate">{sermonTitle || "Full Report"}</h1>
          <p className="font-sans text-[10px]" style={{ color: "#C8D0DA" }}>{report.wordCount.toLocaleString()} words · Score {overallScore}/100</p>
        </div>
      </div>

      <div className="flex-1 scrollable px-4 pt-2 pb-6 space-y-3">

        {/* B. Plank Integrity */}
        <Section icon={<Anchor size={16} color="#D4A73B" />} title="Plank Integrity">
          <p className="font-sans text-[11px] mb-3 leading-relaxed" style={{ color: "#6B7280" }}>
            We evaluate your message based on the 3 essential planks of revival.
          </p>
          <div className="space-y-2.5">
            {report.planks.map((p) => (
              <div key={p.name} className="rounded-xl overflow-hidden flex"
                style={{ background: "#fff", border: `1px solid ${p.pass ? "rgba(47,168,102,0.3)" : "rgba(229,167,47,0.35)"}`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <div className="w-1.5 flex-shrink-0" style={{ background: p.pass ? "#2FA866" : "#E5A72F" }} />
                <div className="flex items-start gap-3 px-3 py-3 flex-1">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: p.pass ? "rgba(47,168,102,0.12)" : "rgba(229,167,47,0.12)" }}>
                    {p.pass
                      ? <CheckCircle size={14} color="#2FA866" />
                      : <AlertTriangle size={13} color="#E5A72F" />
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-sans font-bold text-navy text-xs">{p.name}</p>
                      <span className="font-sans text-[10px] font-bold flex-shrink-0"
                        style={{ color: p.pass ? "#2FA866" : "#E5A72F" }}>
                        {p.pass ? "Pass" : "Warning"}
                      </span>
                    </div>
                    <p className="font-sans text-[11px] mt-0.5 leading-relaxed" style={{ color: "#6B7280" }}>{p.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* C. Starting Point Gatekeeper */}
        <Section icon={<BookOpen size={16} color="#3FA9F5" />} title="Starting Point Gatekeeper">
          <div className="space-y-2.5">
            <StatusPill
              pass={report.startingPointPass}
              label={report.startingPointPass ? "Strong Foundation" : report.startingPointNote.includes("Sliding") ? "Sliding into the Congregation" : "Needs Clarification"}
            />
            <p className="font-sans text-xs leading-relaxed" style={{ color: "#6B7280" }}>{report.startingPointNote}</p>
          </div>
        </Section>

        {/* D. Internal Gyro */}
        <Section icon={<Scale size={16} color="#D4A73B" />} title="Internal Gyro">
          <p className="font-sans text-[11px] mb-2 leading-relaxed" style={{ color: "#6B7280" }}>
            We assess thematic balance across key tension areas.
          </p>
          <GyroCompass />
          {report.indispensabilityFlag && (
            <div className="mt-2 rounded-xl px-3 py-2.5" style={{ background: "rgba(229,167,47,0.1)", border: "1px solid rgba(229,167,47,0.3)" }}>
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={12} color="#E5A72F" />
                <span className="font-sans font-bold text-xs" style={{ color: "#0B1F3A" }}>Ego Flag Detected</span>
              </div>
              <p className="font-sans text-[11px] italic leading-relaxed" style={{ color: "#6B7280" }}>
                High I/Me density — &ldquo;Stick your finger in a glass of water and pull it out. If it doesn&apos;t leave a hole, you&apos;re not indispensable.&rdquo;
              </p>
            </div>
          )}
          <div className="mt-3 rounded-xl px-3 py-2.5 flex items-center gap-3" style={{ background: "rgba(47,168,102,0.08)", border: "1px solid rgba(47,168,102,0.25)" }}>
            <CheckCircle size={16} color="#2FA866" className="flex-shrink-0" />
            <div>
              <p className="font-sans font-bold text-navy text-xs">Indispensability Check</p>
              <p className="font-sans text-[11px] mt-0.5" style={{ color: "#6B7280" }}>
                {report.indispensabilityFlag ? "Over-reliance on personal pronoun detected." : "No overuse of self-reference detected."}
              </p>
            </div>
          </div>
        </Section>

        {/* E. Ventilation Ratio */}
        <Section icon={<Wind size={16} color="#3FA9F5" />} title="Ventilation Report" defaultOpen={false}>
          <div className="space-y-3">
            {/* Large ratio display */}
            <div className="flex items-center gap-5 py-2">
              <div className="flex flex-col items-center">
                <span className="font-playfair font-bold leading-none" style={{ fontSize: 52, color: report.ventilationWarning ? "#E5A72F" : "#3FA9F5" }}>
                  {Math.min(100, Math.round((report.ventilationRatio / 3) * 100))}%
                </span>
                <span className="font-sans text-sm font-bold mt-1" style={{ color: report.ventilationWarning ? "#E5A72F" : "#2FA866" }}>
                  {report.ventilationWarning ? "Needs Air" : "Good"}
                </span>
              </div>
              <div className="flex-1">
                <Wind size={28} color={report.ventilationWarning ? "#E5A72F" : "#3FA9F5"} style={{ marginBottom: 8 }} />
                <p className="font-sans text-xs leading-relaxed" style={{ color: "#6B7280" }}>
                  {report.ventilationWarning
                    ? "Your message needs more illustrative breath to carry the congregation."
                    : "Your message has good breath with timely illustrations."}
                </p>
              </div>
            </div>
            {/* Recommended metaphor */}
            {report.metaphorHits.filter((m) => m.triggered).slice(0, 1).map((m) => (
              <div key={m.name}>
                <p className="font-sans text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "#6B7280" }}>Recommended Metaphor</p>
                <div className="rounded-xl p-3 flex gap-3" style={{ background: "rgba(63,169,245,0.08)", border: "1px solid rgba(63,169,245,0.25)" }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(63,169,245,0.15)" }}>
                    <Lightbulb size={16} color="#3FA9F5" />
                  </div>
                  <div>
                    <p className="font-sans font-bold text-navy text-xs">{m.name}</p>
                    <p className="font-sans text-[11px] mt-0.5 leading-relaxed" style={{ color: "#6B7280" }}>{m.recommendation}</p>
                  </div>
                </div>
              </div>
            ))}
            {report.ventilationWarning && (
              <div>
                <p className="font-sans text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: "#6B7280" }}>Areas to Improve</p>
                <div className="rounded-xl px-3 py-2.5 flex items-center gap-2" style={{ background: "rgba(229,167,47,0.08)", border: "1px solid rgba(229,167,47,0.3)" }}>
                  <AlertTriangle size={12} color="#E5A72F" className="flex-shrink-0" />
                  <p className="font-sans text-xs" style={{ color: "#0B1F3A" }}>Add one more illustration before the final celebration.</p>
                </div>
              </div>
            )}
          </div>
        </Section>

        {/* F. Cadence Analysis */}
        <Section icon={<Mic2 size={16} color="#D4A73B" />} title="Cadence Analysis" defaultOpen={false}>
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <span className="font-sans font-bold text-navy text-xs">Cadence Flow</span>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold font-sans" style={{
                background: report.climaxAuthenticity === "Power (Spirit)" ? "rgba(47,168,102,0.12)" : "rgba(229,167,47,0.12)",
                color: report.climaxAuthenticity === "Power (Spirit)" ? "#2FA866" : "#E5A72F",
              }}>
                {report.climaxAuthenticity === "Power (Spirit)" ? "Great Progression" : "Needs Work"}
              </span>
            </div>
            {/* Waveform bars */}
            <div className="rounded-xl p-3" style={{ background: "rgba(11,31,58,0.06)", border: "1px solid rgba(212,167,59,0.15)" }}>
              <div className="flex items-end gap-px" style={{ height: 64 }}>
                {[16,20,18,24,20,22,20,26,22].map((h,i) => (
                  <div key={`a${i}`} className="flex-1 rounded-sm" style={{ height: h, background: "#3FA9F5", opacity: 0.55 + i*0.04 }} />
                ))}
                {[28,32,30,36,34,38,36,40,38].map((h,i) => (
                  <div key={`b${i}`} className="flex-1 rounded-sm" style={{ height: h, background: "#D4A73B", opacity: 0.6 + i*0.03 }} />
                ))}
                {[42,46,50,54,50,58,54,62,58].map((h,i) => (
                  <div key={`c${i}`} className="flex-1 rounded-sm" style={{ height: h, background: "#F0C96A", opacity: 0.7 + i*0.03 }} />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-sans text-[9px] font-semibold" style={{ color: "#6B7280" }}>Teaching</span>
                <span className="font-sans text-[9px] font-semibold" style={{ color: "#6B7280" }}>Transition</span>
                <span className="font-sans text-[9px] font-semibold" style={{ color: "#6B7280" }}>Celebration</span>
              </div>
            </div>
            {/* Metric rows */}
            <div className="space-y-0.5">
              {[
                { label: "Rhythmic Repetition",      val: report.inquiryOfSubmission ? "Strong" : "Good",  color: report.inquiryOfSubmission ? "#2FA866" : "#3FA9F5" },
                { label: "Short Powerful Statements", val: "Good",                                          color: "#3FA9F5" },
                { label: "Climax Elevation",          val: report.climaxAuthenticity === "Power (Spirit)" ? "Strong" : "Review", color: report.climaxAuthenticity === "Power (Spirit)" ? "#2FA866" : "#E5A72F" },
                { label: "Affirmation Density",       val: report.startingPointPass ? "Good" : "Low",       color: report.startingPointPass ? "#3FA9F5" : "#E5A72F" },
                { label: "Call to Action",            val: report.inquiryOfSubmission ? "Strong" : "Weak",  color: report.inquiryOfSubmission ? "#2FA866" : "#ef4444" },
              ].map(({ label, val, color }) => (
                <div key={label} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid rgba(11,31,58,0.08)" }}>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                    <span className="font-sans text-navy text-xs">{label}</span>
                  </div>
                  <span className="font-sans text-xs font-bold" style={{ color }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Scripture Integrity */}
        <Section icon={<BookOpen size={16} color="#D4A73B" />} title="Scriptural Integrity" defaultOpen={false}>
          <div className="space-y-2.5">
            <div className="flex gap-2">
              <StatusPill pass={report.scriptureIntegrity.citation} label="Citation" />
              <StatusPill pass={report.scriptureIntegrity.integration} label="Integration" />
            </div>
            <p className="font-sans text-xs leading-relaxed" style={{ color: "#6B7280" }}>{report.scriptureIntegrity.note}</p>
          </div>
        </Section>

        {/* G. Corrective Actions */}
        {report.correctives.length > 0 && (
          <Section icon={<Flame size={16} color="#ef4444" />} title="Corrective Actions" defaultOpen={true}>
            <div className="space-y-2.5">
              {report.correctives.map((c, i) => (
                <div key={i} className="rounded-xl pl-3 pr-3 py-2.5" style={{ borderLeft: "4px solid #ef4444", background: "rgba(239,68,68,0.06)" }}>
                  <p className="font-sans text-xs italic leading-relaxed" style={{ color: "#0B1F3A" }}>{c}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* AI Enrichment */}
        <div className="card-ivory overflow-hidden">
          <div className="px-4 py-3.5 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(212,167,59,0.15)" }}>
            <div className="flex items-center gap-2.5">
              <Sparkles size={16} color="#D4A73B" />
              <span className="font-sans font-bold text-navy text-sm">AI Narrative Enrichment</span>
            </div>
            {!enrichment && !enrichmentLoading && (
              <button
                onClick={onEnrich}
                className="px-3 py-1.5 rounded-full text-navy text-xs font-sans font-bold active:opacity-80"
                style={{ background: "linear-gradient(135deg, #F4C85A, #D4A73B)", boxShadow: "0 2px 8px rgba(212,167,59,0.35)" }}
              >
                Enrich
              </button>
            )}
          </div>
          <div className="px-4 py-4">
            {enrichmentLoading ? (
              <div className="flex items-center gap-3 text-sm font-sans" style={{ color: "#3FA9F5" }}>
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Consulting the Preaching Algorithm…
              </div>
            ) : enrichment ? (
              <div className="prose prose-sm max-w-none" style={{ color: "#0B1F3A" }}>
                <ReactMarkdown>{enrichment}</ReactMarkdown>
              </div>
            ) : (
              <p className="font-sans text-xs italic" style={{ color: "#6B7280" }}>
                Tap &ldquo;Enrich&rdquo; for a narrative deepening powered by Gemini AI — grounded in the Preaching Algorithm.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
