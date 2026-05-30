import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:        "#0B1F3A",
        "navy-deep": "#061528",
        gold:        "#D4A73B",
        "gold-light":"#F4C85A",
        "gold-dark": "#C89224",
        ivory:       "#F6F1E8",
        "spirit-blue":"#3FA9F5",
        "steel-gray": "#C8D0DA",
        "muted":      "#C8D0DA",
        "success":    "#2FA866",
        "warning":    "#E5A72F",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "Arial", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      keyframes: {
        "fade-in": { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "glow-pulse": { "0%, 100%": { boxShadow: "0 0 20px 4px rgba(212,167,59,0.4)" }, "50%": { boxShadow: "0 0 40px 12px rgba(212,167,59,0.7)" } },
        "scale-in": { "0%": { opacity: "0", transform: "scale(0.92)" }, "100%": { opacity: "1", transform: "scale(1)" } },
        "slide-up": { "0%": { opacity: "0", transform: "translateY(24px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out forwards",
        "fade-in-delay": "fade-in 0.6s ease-out 0.3s forwards",
        "fade-in-delay-2": "fade-in 0.6s ease-out 0.6s forwards",
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        "scale-in": "scale-in 0.5s ease-out forwards",
        "slide-up": "slide-up 0.5s ease-out forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
