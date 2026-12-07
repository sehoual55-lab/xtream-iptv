import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        // Near-black base (kept under "charcoal" key so all
        // existing components adopt the new palette automatically)
        charcoal: {
          950: "#0a0a0d",
          900: "#0f0f13",
          800: "#16161b",
          700: "#1f1f26",
          600: "#2c2c35",
          500: "#3f3f4a",
        },
        graphite: {
          950: "#0a0a0d",
          900: "#0f0f13",
          800: "#16161b",
          700: "#1f1f26",
          600: "#2c2c35",
          500: "#3f3f4a",
        },
        // Netflix-style red primary accent (kept under "gold" key for reuse)
        gold: {
          light: "#ff4d57",
          DEFAULT: "#e50914",
          400: "#ff2a36",
          500: "#c40812",
          dark: "#8f0610",
        },
        orange: {
          light: "#ff4d57",
          DEFAULT: "#e50914",
          400: "#ff2a36",
          500: "#c40812",
          dark: "#8f0610",
        },
        // Soft rose secondary accent (kept under "cyan" key for reuse)
        cyan: {
          light: "#ffc2c5",
          DEFAULT: "#ff7a82",
          400: "#ff959b",
          500: "#ff5c66",
          dark: "#d93a44",
        },
        ice: {
          light: "#ffc2c5",
          DEFAULT: "#ff7a82",
          400: "#ff959b",
          500: "#ff5c66",
          dark: "#d93a44",
        },
        silver: {
          light: "#e6edf3",
          DEFAULT: "#aeb9c7",
          400: "#8b98a9",
          500: "#6b7787",
          dark: "#4a5563",
        },
        emerald: {
          light: "#6ee7b7",
          DEFAULT: "#10b981",
          400: "#34d399",
          500: "#059669",
          dark: "#047857",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        glow: "0 0 45px -10px rgba(229, 9, 20, 0.55)",
        "glow-ice": "0 0 45px -10px rgba(255, 122, 130, 0.45)",
        "glow-emerald": "0 0 40px -10px rgba(16, 185, 129, 0.4)",
        card: "0 10px 45px -14px rgba(0, 0, 0, 0.8)",
        "card-hover": "0 24px 70px -14px rgba(0, 0, 0, 0.9)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        // "gold-gradient" is now the electric-orange gradient (reused across components)
        "gold-gradient": "linear-gradient(135deg, #ff4d57 0%, #e50914 55%, #8f0610 100%)",
        "orange-gradient": "linear-gradient(135deg, #ff4d57 0%, #e50914 55%, #8f0610 100%)",
        "ice-gradient": "linear-gradient(135deg, #ffc2c5 0%, #ff7a82 50%, #d93a44 100%)",
        "cyan-gradient": "linear-gradient(135deg, #ffc2c5 0%, #ff7a82 50%, #d93a44 100%)",
        "emerald-gradient": "linear-gradient(135deg, #6ee7b7 0%, #10b981 50%, #047857 100%)",
        "premium-gradient": "linear-gradient(135deg, rgba(229,9,20,0.92) 0%, rgba(143,6,16,0.9) 100%)",
        "grid-lines":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-22px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        radar: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        ping2: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
        "data-stream": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "48px 48px" },
        },
        "poster-up": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
        "poster-down": {
          "0%": { transform: "translateY(-50%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        radar: "radar 6s linear infinite",
        ping2: "ping2 2.4s cubic-bezier(0,0,0.2,1) infinite",
        "data-stream": "data-stream 3s linear infinite",
        "grid-pan": "grid-pan 8s linear infinite",
        "poster-up": "poster-up 80s linear infinite",
        "poster-down": "poster-down 80s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
