import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          black: "#333333",
          charcoal: "#2D2F33",
          panel: "#2A2C30",
          border: "#4F5155",
        },
        brand: {
          glow: "#A72C32",
          core: "#A72C32",
          deep: "#7B1F24",
        },
        neutral: {
          light: "#F8F9FA",
          mid: "#949699",
          dark: "#333333",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #A72C32 0%, #949699 100%)",
        "grad-radial-glow": "radial-gradient(circle at center, rgba(167,44,50,0.18) 0%, transparent 70%)",
        "grad-panel": "linear-gradient(180deg, rgba(248,249,250,0.06) 0%, rgba(248,249,250,0.01) 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(167,44,50,0.25)",
        "glow-lg": "0 0 80px rgba(167,44,50,0.3)",
        panel: "0 8px 32px rgba(0,0,0,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseSlow: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
