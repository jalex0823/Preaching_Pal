"use client";

import { useState, useCallback } from "react";
import { runAudit, AuditReport as AuditReportType } from "@/lib/auditEngine";
import SplashScreen from "@/components/screens/SplashScreen";
import OnboardingScreen from "@/components/screens/OnboardingScreen";
import HomeScreen from "@/components/screens/HomeScreen";
import AuditInputScreen from "@/components/screens/AuditInputScreen";
import AuditReportScreen from "@/components/screens/AuditReportScreen";
import SettingsScreen from "@/components/screens/SettingsScreen";
import PlaceholderScreen from "@/components/screens/PlaceholderScreen";
import BottomNav from "@/components/BottomNav";

type Screen =
  | "splash"
  | "onboarding"
  | "home"
  | "audit"
  | "report"
  | "library"
  | "insights"
  | "settings";

const BOTTOM_NAV_SCREENS: Screen[] = ["home", "library", "insights", "settings"];

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [report, setReport] = useState<AuditReportType | null>(null);
  const [sermonTitle, setSermonTitle] = useState("");
  const [pendingText, setPendingText] = useState("");
  const [pendingKey, setPendingKey] = useState("");
  const [enrichment, setEnrichment] = useState("");
  const [enrichmentLoading, setEnrichmentLoading] = useState(false);
  const [auditLoading, setAuditLoading] = useState(false);
  const [recentScore, setRecentScore] = useState<number | null>(null);

  const handleSplashComplete = useCallback(() => setScreen("onboarding"), []);
  const handleOnboardingStart = useCallback(() => setScreen("home"), []);
  const handleOnboardingSample = useCallback(() => {
    const sampleText = `Brothers and sisters, I come to you today on the foundation of John chapter 3. Jesus said, "Ye must be born again." Not born into a denomination, not born into a pew, not born because your grandmother prayed — you must be born again. Nicodemus came to Jesus by night and Jesus told him plainly: membership on a roll does not equal entry into the Kingdom.\n\nAnd then in John 12:32, Jesus said "And I, if I be lifted up from the earth, will draw all men unto me." Our task today is to lift Jesus. Not to lift our programs, not to lift our choir, not to lift our building fund — but to lift Jesus. When we lift Jesus, He does the drawing.\n\nFinally, in John 13:34, Jesus gave us a new commandment — that we love one another as He has loved us. Not as the world loves, not with preference and prejudice, but as He has loved us.\n\nLord, what wilt thou have me to do? That is the inquiry of Acts 9:6. That is the question that changed Saul of Tarsus. And that is the question that will change this congregation today.\n\nYou know, I think about an oak tree. The reason an oak tree stands through every storm is because of the tap root. That root goes deep into the mother earth for food and water and stability. Your sermon, your life, your ministry — it needs a tap root. And that tap root is the Word of God.\n\nI know He will. He has been a mother for me. He has been a father for me. Early Sunday morning — He got up! Do you know Him? Yeah. He's the one who paid the premium at Calvary so you could have the Old Folk Pension Plan — My God shall supply all your needs according to His riches in glory.`;
    setAuditLoading(true);
    setPendingText(sampleText);
    setSermonTitle("Sample Sermon — The Three Planks of Revival");
    setTimeout(() => {
      const result = runAudit(sampleText);
      setReport(result);
      setRecentScore(Math.round(((result.planks.filter(p=>p.pass).length/3)*35)+(result.startingPointPass?20:0)+(result.inquiryOfSubmission?15:0)+(result.balanceScore==="High"?15:result.balanceScore==="Medium"?8:0)+(result.climaxAuthenticity==="Power (Spirit)"?15:result.climaxAuthenticity==="Unclear"?7:0)));
      setAuditLoading(false);
      setEnrichment("");
      setScreen("report");
    }, 600);
  }, []);

  function handleNavigate(id: string) {
    setScreen(id as Screen);
  }

  function handleAnalyze(text: string, key: string, title: string) {
    setAuditLoading(true);
    setPendingText(text);
    setPendingKey(key);
    setSermonTitle(title);
    setEnrichment("");
    setTimeout(() => {
      const result = runAudit(text);
      setReport(result);
      setRecentScore(Math.round(((result.planks.filter(p=>p.pass).length/3)*35)+(result.startingPointPass?20:0)+(result.inquiryOfSubmission?15:0)+(result.balanceScore==="High"?15:result.balanceScore==="Medium"?8:0)+(result.climaxAuthenticity==="Power (Spirit)"?15:result.climaxAuthenticity==="Unclear"?7:0)));
      setAuditLoading(false);
      setScreen("report");
    }, 500);
  }

  async function handleEnrich() {
    if (!report) return;
    setEnrichmentLoading(true);
    setEnrichment("");
    try {
      const res = await fetch("/api/enrich", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-gemini-key": pendingKey },
        body: JSON.stringify({ sermonText: pendingText, auditReport: report }),
      });
      const data = await res.json();
      setEnrichment(data.enrichment ?? data.error ?? "");
    } catch {
      setEnrichment("Network error. Please try again.");
    } finally {
      setEnrichmentLoading(false);
    }
  }

  const showBottomNav = BOTTOM_NAV_SCREENS.includes(screen);
  const bottomNavActive = screen === "audit" ? "audit" : screen;

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden" style={{ background: "#030810" }}>
      {/* Mobile frame — max 390px wide (iPhone 15 width), centered on desktop */}
      <div className="flex-1 flex flex-col w-full mx-auto overflow-hidden relative" style={{ maxWidth: 390, background: "#0B1F3A", boxShadow: "0 0 80px rgba(0,0,0,0.8)" }}>
        {screen === "splash" && <SplashScreen onComplete={handleSplashComplete} />}
        {screen === "onboarding" && (
          <OnboardingScreen onStart={handleOnboardingStart} onSample={handleOnboardingSample} />
        )}
        {screen === "home" && <HomeScreen onNavigate={handleNavigate} recentAudit={recentScore !== null && sermonTitle ? { title: sermonTitle, date: new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}), score: recentScore } : null} />}
        {screen === "audit" && (
          <AuditInputScreen
            onBack={() => setScreen("home")}
            onAnalyze={handleAnalyze}
            loading={auditLoading}
          />
        )}
        {screen === "report" && report && (
          <AuditReportScreen
            report={report}
            sermonTitle={sermonTitle}
            enrichment={enrichment}
            enrichmentLoading={enrichmentLoading}
            onBack={() => setScreen("audit")}
            onEnrich={handleEnrich}
          />
        )}
        {screen === "library" && (
          <PlaceholderScreen
            title="Sermon Library"
            sub="Save, search, and revisit past sermon audits. Full persistence coming in Phase 2."
          />
        )}
        {screen === "insights" && (
          <PlaceholderScreen
            title="Insights"
            sub="Track your plank integrity scores and audit trends over time. Coming in Phase 2."
          />
        )}
        {screen === "settings" && <SettingsScreen onBack={() => setScreen("home")} />}

        {showBottomNav && (
          <BottomNav active={bottomNavActive} onNavigate={handleNavigate} />
        )}
      </div>
    </div>
  );
}
