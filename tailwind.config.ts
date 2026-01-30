import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Force rebuild
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#ffffff",
        accent: "#D4AF37",
        bgWarm: "#fffbf5",
        textMain: "#1a1a1a",
      },
      fontFamily: {
        display: ["'GT America Expanded Bold'", "sans-serif"],
        body: ["'GT America Expanded Regular'", "sans-serif"],
      },
      letterSpacing: {
        extended: "-0.01em",
        tighter: "-0.05em",
      },
      spacing: {
        section: "160px",
      },
      borderRadius: {
        pill: "100px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        slideUpFade: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        arrowPulse: {
          "0%": { transform: "translateY(-5px)", opacity: "0" },
          "50%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(5px)", opacity: "0" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        slideUpFade: "slideUpFade 0.6s cubic-bezier(0.19, 1, 0.22, 1)",
        arrowPulse: "arrowPulse 2s infinite ease-in-out",
      },
    },
  },
  plugins: [],
};
export default config;
