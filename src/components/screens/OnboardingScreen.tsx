"use client";

import { useState } from "react";
import { ChevronRight, BookOpen, Scale, Mic2, Sparkles } from "lucide-react";

const SLIDES = [
  {
    icon: <BookOpen size={40} className="text-gold" />,
    title: "Audit Sermons with\nSpiritual Insight",
    body: "Evaluate every sermon against the Planks of Revival — New Birth, Lifting Jesus, and the Commandment of Love.",
  },
  {
    icon: <Scale size={40} className="text-gold" />,
    title: "Check Christ-Centered\nBalance",
    body: "The Internal Gyro detects thematic imbalance across denominational, institutional, familial, and political tensions.",
  },
  {
    icon: <Mic2 size={40} className="text-gold" />,
    title: "Improve Cadence,\nClarity & Delivery",
    body: "Measure your Ventilation Ratio and Climax Authenticity — distinguishing the Power of the Spirit from the Strength of Biceps.",
  },
  {
    icon: <Sparkles size={40} className="text-gold" />,
    title: "AI-Powered Homiletic\nRecommendations",
    body: "Receive corrective guidance in the Tough Love tone of the Preaching Algorithm of Rev. Campbell and Rev. Daniels.",
  },
];

interface Props {
  onStart: () => void;
  onSample: () => void;
}

export default function OnboardingScreen({ onStart, onSample }: Props) {
  const [current, setCurrent] = useState(0);
  const slide = SLIDES[current];
  const isLast = current === SLIDES.length - 1;

  function next() {
    if (isLast) onStart();
    else setCurrent((c) => c + 1);
  }

  return (
    <div className="fixed inset-0 navy-gradient flex flex-col">
      {/* Skip */}
      <div className="flex justify-end px-5 pt-12 pb-2">
        <button onClick={onStart} className="text-steel-gray text-sm font-sans font-medium">
          Skip
        </button>
      </div>

      {/* Slide content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 border border-gold/30 flex items-center justify-center mb-8 animate-scale-in">
          {slide.icon}
        </div>
        <h2
          key={`title-${current}`}
          className="font-playfair text-3xl font-bold text-ivory leading-tight mb-4 animate-fade-in whitespace-pre-line"
        >
          {slide.title}
        </h2>
        <p
          key={`body-${current}`}
          className="font-sans text-steel-gray text-base leading-relaxed animate-fade-in-delay opacity-0"
        >
          {slide.body}
        </p>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mb-6">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}>
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                background: i === current ? "#D4A73B" : "rgba(255,255,255,0.2)",
              }}
            />
          </button>
        ))}
      </div>

      {/* CTAs */}
      <div className="px-6 pb-10 space-y-3">
        <button
          onClick={next}
          className="w-full py-4 rounded-2xl gold-gradient text-navy font-sans font-bold text-base flex items-center justify-center gap-2 active:opacity-80 transition-opacity shadow-lg"
        >
          {isLast ? "Start Sermon Audit" : "Next"}
          <ChevronRight size={18} />
        </button>
        {isLast && (
          <button
            onClick={onSample}
            className="w-full py-3 rounded-2xl border border-gold/40 text-gold font-sans font-medium text-sm active:opacity-70 transition-opacity"
          >
            View Sample Report
          </button>
        )}
      </div>
    </div>
  );
}
