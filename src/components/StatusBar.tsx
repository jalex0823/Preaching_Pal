"use client";

export default function StatusBar({ light = true }: { light?: boolean }) {
  const color = light ? "#F6F1E8" : "#0B1F3A";
  return (
    <div
      className="flex-shrink-0 flex items-center justify-between px-6"
      style={{ height: 44, paddingTop: 0, color }}
    >
      {/* Time */}
      <span style={{ fontFamily: "inherit", fontSize: 15, fontWeight: 600, color, letterSpacing: -0.3 }}>
        9:41
      </span>
      {/* Right icons */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* Signal */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0"   y="9"  width="3" height="3"  rx="0.8" fill={color} fillOpacity="0.35"/>
          <rect x="4.5" y="6"  width="3" height="6"  rx="0.8" fill={color} fillOpacity="0.55"/>
          <rect x="9"   y="3"  width="3" height="9"  rx="0.8" fill={color} fillOpacity="0.8"/>
          <rect x="13.5" y="0" width="3" height="12" rx="0.8" fill={color}/>
        </svg>
        {/* Wifi */}
        <svg width="16" height="12" viewBox="0 0 24 18" fill="none">
          <circle cx="12" cy="16" r="2.2" fill={color}/>
          <path d="M6.2 10.8a8.2 8.2 0 0111.6 0" stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.75"/>
          <path d="M2 6.5A13.9 13.9 0 0122 6.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.4"/>
        </svg>
        {/* Battery */}
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke={color} strokeOpacity="0.35"/>
          <rect x="23" y="4" width="2.5" height="5" rx="1.2" fill={color} fillOpacity="0.4"/>
          <rect x="2"  y="2" width="17" height="9" rx="2" fill={color} fillOpacity="0.9"/>
        </svg>
      </div>
    </div>
  );
}
