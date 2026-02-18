import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        fredoka: ["var(--font-fredoka)", "cursive"],
        nunito: ["var(--font-nunito)", "sans-serif"],
      },
      colors: {
        yellow: "#FFD93D",
        orange: "#FF6B35",
        pink: "#FF6B9D",
        "game-green": "#52C41A",
        "game-blue": "#4D9FEC",
        purple: "#9B59B6",
        teal: "#1ABC9C",
        "game-red": "#E74C3C",
        "game-bg": "#0e1a2e",
      },
      keyframes: {
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        pop: {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-6px)" },
          "75%": { transform: "translateX(6px)" },
        },
        popIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          from: { transform: "translate(0, 0) scale(1)" },
          to: { transform: "translate(30px, 20px) scale(1.1)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "0.9" },
        },
        fall: {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(110vh) rotate(720deg)", opacity: "0" },
        },
        spin: {
          from: { transform: "rotate(-20deg) scale(0.5)" },
          to: { transform: "rotate(0deg) scale(1)" },
        },
      },
      animation: {
        bob: "bob 2s ease-in-out infinite",
        pop: "pop 0.3s ease",
        shake: "shake 0.4s ease",
        popIn: "popIn 0.3s ease",
        drift: "drift 8s ease-in-out infinite alternate",
        twinkle: "twinkle 3s ease-in-out infinite",
        fall: "fall 3s ease-in forwards",
        spin: "spin 1s ease",
      },
    },
  },
  plugins: [],
};

export default config;
