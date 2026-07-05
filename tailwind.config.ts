import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0B0B0B",
        "base-soft": "#101012",
        "base-elevated": "#141416",
        surface: "rgba(255,255,255,0.045)",
        "surface-hover": "rgba(255,255,255,0.075)",
        border: "rgba(255,255,255,0.09)",
        "border-strong": "rgba(255,255,255,0.16)",
        red: {
          DEFAULT: "#FF2D2D",
          dim: "#C4171C",
          glow: "#FF6161",
          50: "#FFE9E9",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          muted: "#A5A5AA",
          faint: "#6B6B70",
        },
        ok: "#33D17A",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      borderRadius: {
        premium: "18px",
        "premium-lg": "24px",
        "premium-sm": "12px",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.35)",
        "soft-lg": "0 20px 60px rgba(0,0,0,0.45)",
        glow: "0 0 0 1px rgba(255,45,45,0.25), 0 12px 40px rgba(255,45,45,0.18)",
        "glow-lg": "0 0 0 1px rgba(255,45,45,0.35), 0 25px 70px rgba(255,45,45,0.25)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(11,11,11,0) 0%, #0B0B0B 100%)",
        "red-radial":
          "radial-gradient(circle at 50% 0%, rgba(255,45,45,0.18), transparent 60%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
