import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#08080f",
        surface: "#0f0f1a",
        surface2: "#141425",
        border: "rgba(255,255,255,0.06)",
        accent: "#7c3aed",
        accent2: "#06b6d4",
        accent3: "#f59e0b",
      },
      fontFamily: {
        display: ["var(--font-syne)"],
        sans: ["var(--font-dm-sans)"],
      },
      boxShadow: {
        glow: "0 20px 60px rgba(124, 58, 237, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
