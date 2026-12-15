import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#05080f",
        "night-2": "#080d18",
        panel: "#0b1220",
        "panel-2": "#0f1728",
        ink: "#080b12",
        paper: "#f2efe7",
        "paper-2": "#e8e4d9",
        white: "#f7f8fb",
        mist: "#95a0b5",
        "mist-dim": "#7f8ca3",
        cyan: "#63e3f1",
        electric: "#6c9cff",
        mint: "#62e6b2",
        amber: "#f0b56d",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        page: "1240px",
      },
      letterSpacing: {
        label: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
