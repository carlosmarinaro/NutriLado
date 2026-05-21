import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Map a tus tokens del brand-system
        brand: {
          primary: "var(--brand-primary)",
          accent: "var(--brand-accent)",
          bgLight: "var(--brand-bg-light)",
          bgDark: "var(--brand-bg-dark)",
          text: "var(--brand-text-base)",
          textSoft: "var(--brand-text-soft)",
          alert: "var(--brand-alert)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        caption: ["var(--font-caption)"],
      },
    },
  },
  plugins: [],
};

export default config;
