import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0010",
        surface: "#12001f",
        "surface-raised": "#1a0030",
        brand: {
          950: "#1a0040",
          900: "#2d0060",
          800: "#4a0080",
          700: "#6600b3",
          600: "#8800e6",
          500: "#aa00ff",
          400: "#cc44ff",
          300: "#dd88ff",
          200: "#eebfff",
          100: "#f7e5ff",
        },
        gold: "#c9a227",
        "text-primary": "#f0e6ff",
        "text-secondary": "#a07cbf",
        "text-muted": "#6b5080",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        jp: ["var(--font-noto-sans-jp)", "sans-serif"],
      },
      animation: {
        "orb-drift-1": "orbDrift1 12s ease-in-out infinite",
        "orb-drift-2": "orbDrift2 16s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.5s ease-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        orbDrift1: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -20px) scale(1.05)" },
          "66%": { transform: "translate(-20px, 15px) scale(0.95)" },
        },
        orbDrift2: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-40px, 30px) scale(1.08)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
