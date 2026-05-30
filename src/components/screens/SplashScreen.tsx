"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface Props {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: Props) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 150);
    const t2 = setTimeout(() => setPhase(2), 700);
    const t3 = setTimeout(() => setPhase(3), 1400);
    const t4 = setTimeout(() => onComplete(), 3200);
    return () => {
      clearTimeout(t1); clearTimeout(t2);
      clearTimeout(t3); clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "radial-gradient(ellipse 80% 70% at 50% 40%, #0F2A4A 0%, #081627 50%, #030810 100%)",
      }}
    >
      {/* Outer ambient ring */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 420, height: 420,
          top: "50%", left: "50%",
          transform: "translate(-50%, -54%)",
          background: "radial-gradient(circle, rgba(212,167,59,0.14) 0%, transparent 68%)",
          transition: "opacity 1.2s ease",
          opacity: phase >= 2 ? 1 : 0,
        }}
      />
      {/* Inner tight glow */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          width: 220, height: 220,
          top: "50%", left: "50%",
          transform: "translate(-50%, -56%)",
          background: "radial-gradient(circle, rgba(212,167,59,0.25) 0%, transparent 70%)",
          transition: "opacity 0.9s ease",
          opacity: phase >= 2 ? 1 : 0,
        }}
      />

      {/* Logo */}
      <div
        style={{
          opacity: phase >= 1 ? 1 : 0,
          transform: phase >= 1 ? "scale(1) translateY(0px)" : "scale(0.82) translateY(28px)",
          transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)",
          filter: phase >= 2
            ? "drop-shadow(0 0 40px rgba(212,167,59,0.5)) drop-shadow(0 0 12px rgba(212,167,59,0.3))"
            : "none",
        }}
      >
        <Image
          src="/images/logo.png"
          alt="Preaching Pal"
          width={260}
          height={260}
          priority
          style={{ objectFit: "contain", display: "block" }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          marginTop: 8,
          opacity: phase >= 2 ? 1 : 0,
          transform: phase >= 2 ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
          textAlign: "center",
        }}
      >
        <p style={{
          fontFamily: "var(--font-montserrat), sans-serif",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.24em",
          color: "#3FA9F5",
          textTransform: "uppercase",
        }}>
          Your AI Homiletics Companion
        </p>
      </div>

      {/* Loading bar */}
      <div
        className="absolute"
        style={{
          bottom: 52,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: phase >= 3 ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      >
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "#D4A73B",
                animation: `splashDot 1.1s ease-in-out ${i * 0.18}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes splashDot {
          0%, 100% { opacity: 0.2; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.25); }
        }
      `}</style>
    </div>
  );
}

export function AppIcon({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/images/icon_no_title.png"
      alt="Preaching Pal"
      width={size}
      height={size}
      style={{ objectFit: "contain" }}
    />
  );
}
