"use client";

import { AuditReport as AuditReportType } from "@/lib/auditEngine";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Wind,
  BookOpen,
  Scale,
  Mic,
  Flame,
  Anchor,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

interface Props {
  report: AuditReportType;
  enrichment?: string;
  enrichmentLoading?: boolean;
}

function Badge({
  pass,
  label,
}: {
  pass: boolean | null;
  label: string;
}) {
  if (pass === null) return <span className="badge-neutral">{label}</span>;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold",
        pass
          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      )}
    >
      {pass ? <CheckCircle size={12} /> : <XCircle size={12} />}
      {label}
    </span>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
      <h3 className="flex items-center gap-2 text-base font-bold text-gray-800 dark:text-gray-100 mb-3">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}

function BalanceChip({ score }: { score: "Low" | "Medium" | "High" }) {
  const map = {
    Low: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    Medium: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
    High: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200",
  };
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 rounded-full text-sm font-bold",
        map[score]
      )}
    >
      {score}
    </span>
  );
}

export default function AuditReport({ report, enrichment, enrichmentLoading }: Props) {
  return (
    <div className="space-y-5">
      {/* Overall Banner */}
      <div
        className={cn(
          "rounded-xl p-5 border-l-4",
          report.balanceScore === "High" && report.startingPointPass
            ? "bg-emerald-50 border-emerald-500 dark:bg-emerald-950 dark:border-emerald-400"
            : "bg-amber-50 border-amber-500 dark:bg-amber-950 dark:border-amber-400"
        )}
      >
        <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
          Audit Verdict
        </p>
        <p className="text-gray-800 dark:text-gray-100 text-sm leading-relaxed">
          {report.overallSummary}
        </p>
        <p className="mt-2 text-xs text-gray-400">
          {report.wordCount.toLocaleString()} words analyzed
        </p>
      </div>

      {/* Score Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          {
            label: "Balance Score",
            value: <BalanceChip score={report.balanceScore} />,
          },
          {
            label: "Ventilation Ratio",
            value: (
              <span className="text-lg font-bold text-gray-800 dark:text-gray-100">
                {report.ventilationRatio}
                <span className="text-xs font-normal text-gray-400 ml-1">
                  metaphors/500w
                </span>
              </span>
            ),
          },
          {
            label: "Climax Authenticity",
            value: (
              <span
                className={cn(
                  "text-xs font-bold",
                  report.climaxAuthenticity === "Power (Spirit)"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : report.climaxAuthenticity === "Performance (Biceps)"
                    ? "text-red-600 dark:text-red-400"
                    : "text-amber-600 dark:text-amber-400"
                )}
              >
                {report.climaxAuthenticity}
              </span>
            ),
          },
          {
            label: "Inquiry of Submission",
            value: (
              <Badge
                pass={report.inquiryOfSubmission}
                label={report.inquiryOfSubmission ? "Present" : "Absent"}
              />
            ),
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 border border-gray-100 dark:border-gray-700"
          >
            <p className="text-xs text-gray-400 mb-1">{item.label}</p>
            <div>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Starting Point */}
      <Section icon={<BookOpen size={16} className="text-indigo-500" />} title="Starting Point Gatekeeper">
        <div className="flex items-start gap-3">
          <Badge
            pass={report.startingPointPass}
            label={report.startingPointPass ? "PASS" : "FAIL — Sliding into the Congregation"}
          />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          {report.startingPointNote}
        </p>
      </Section>

      {/* Plank Integrity */}
      <Section icon={<Anchor size={16} className="text-blue-500" />} title="Plank Integrity — Planks of Revival">
        <div className="space-y-3">
          {report.planks.map((plank) => (
            <div key={plank.name} className="flex items-start gap-3">
              <div className="mt-0.5">
                <Badge pass={plank.pass} label={plank.pass ? "PASS" : "FAIL"} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {plank.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {plank.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Balance / Internal Gyro */}
      <Section icon={<Scale size={16} className="text-purple-500" />} title="Internal Gyro — Balance Analysis">
        <div className="flex flex-wrap gap-3 items-center mb-2">
          <BalanceChip score={report.balanceScore} />
          {report.indispensabilityFlag && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
              <AlertTriangle size={12} /> Indispensability Flag
            </span>
          )}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">{report.balanceNote}</p>
        {report.indispensabilityFlag && (
          <p className="text-xs text-orange-700 dark:text-orange-300 mt-2 italic">
            High I/Me density detected — &ldquo;Stick your finger in a glass of water and pull it out...&rdquo;
          </p>
        )}

        {/* Tension Points */}
        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Tension Points Detected
          </p>
          {report.tensionPoints.map((tp) => (
            <div
              key={tp.type}
              className={cn(
                "rounded-lg px-3 py-2 border text-sm",
                tp.detected
                  ? "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950"
                  : "border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
              )}
            >
              <div className="flex items-center gap-2 mb-0.5">
                {tp.detected ? (
                  <AlertTriangle size={12} className="text-amber-500 flex-shrink-0" />
                ) : (
                  <CheckCircle size={12} className="text-gray-300 flex-shrink-0" />
                )}
                <span className="font-semibold text-gray-700 dark:text-gray-200">
                  {tp.type}
                </span>
              </div>
              {tp.detected && (
                <p className="text-xs text-gray-500 dark:text-gray-400 ml-4">
                  <span className="font-medium text-amber-700 dark:text-amber-300">Resolution: </span>
                  {tp.resolution}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Ventilation */}
      <Section icon={<Wind size={16} className="text-sky-500" />} title="Ventilation Ratio">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {report.ventilationRatio}
          </span>
          <span className="text-xs text-gray-400">metaphors per 500 words</span>
          {report.ventilationWarning && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
              <AlertTriangle size={12} /> Windows Down
            </span>
          )}
        </div>
        {report.ventilationWarning && (
          <p className="text-sm italic text-sky-700 dark:text-sky-300">
            &ldquo;The windows are down and the air is close. You need to let the fresh air blow in.&rdquo;
          </p>
        )}

        {/* Metaphor Library */}
        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Daniels Metaphor Library
          </p>
          {report.metaphorHits.map((m) => (
            <div
              key={m.name}
              className={cn(
                "rounded-lg px-3 py-2 border text-sm",
                m.triggered
                  ? "border-sky-200 bg-sky-50 dark:border-sky-800 dark:bg-sky-950"
                  : "border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800 opacity-60"
              )}
            >
              <div className="flex items-center gap-2 mb-0.5">
                <Lightbulb
                  size={12}
                  className={m.triggered ? "text-sky-500" : "text-gray-300"}
                />
                <span className="font-semibold text-gray-700 dark:text-gray-200">
                  {m.name}
                </span>
                {m.triggered && (
                  <span className="text-xs text-sky-600 dark:text-sky-400 font-medium">
                    — Recommended
                  </span>
                )}
              </div>
              {m.triggered && (
                <p className="text-xs text-gray-500 dark:text-gray-400 ml-4">
                  {m.recommendation}
                </p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Climax */}
      <Section icon={<Flame size={16} className="text-orange-500" />} title="Climax, Tuning & Cadence">
        <div className="flex items-center gap-3 mb-2">
          <span
            className={cn(
              "inline-block px-3 py-1 rounded-full text-sm font-bold",
              report.climaxAuthenticity === "Power (Spirit)"
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
                : report.climaxAuthenticity === "Performance (Biceps)"
                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
            )}
          >
            {report.climaxAuthenticity}
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">{report.climaxNote}</p>
      </Section>

      {/* Scripture Integrity */}
      <Section icon={<BookOpen size={16} className="text-teal-500" />} title="Anchor Text & Scriptural Integrity">
        <div className="flex flex-wrap gap-2 mb-2">
          <Badge pass={report.scriptureIntegrity.citation} label="Citation" />
          <Badge pass={report.scriptureIntegrity.integration} label="Integration" />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {report.scriptureIntegrity.note}
        </p>
      </Section>

      {/* Corrective Actions */}
      {report.correctives.length > 0 && (
        <Section icon={<Mic size={16} className="text-red-500" />} title="Corrective Actions — Tough Love">
          <div className="space-y-3">
            {report.correctives.map((c, i) => (
              <blockquote
                key={i}
                className="border-l-4 border-red-400 pl-4 text-sm italic text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950 rounded-r-lg py-2 pr-3"
              >
                {c}
              </blockquote>
            ))}
          </div>
        </Section>
      )}

      {/* AI Enrichment */}
      <div className="bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-700 rounded-xl p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-indigo-800 dark:text-indigo-200 mb-3">
          <Flame size={16} className="text-indigo-500" />
          AI Narrative Enrichment (GPT-4o)
        </h3>
        {enrichmentLoading ? (
          <div className="flex items-center gap-3 text-sm text-indigo-600 dark:text-indigo-300">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Consulting the Preaching Algorithm…
          </div>
        ) : enrichment ? (
          <div className="prose prose-sm dark:prose-invert max-w-none text-indigo-900 dark:text-indigo-100">
            <ReactMarkdown>{enrichment}</ReactMarkdown>
          </div>
        ) : (
          <p className="text-sm text-indigo-400 dark:text-indigo-500 italic">
            Click &ldquo;Enrich with AI&rdquo; above to receive a narrative deepening of this audit powered by GPT-4o.
          </p>
        )}
      </div>
    </div>
  );
}
