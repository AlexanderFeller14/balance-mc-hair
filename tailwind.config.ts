import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        canvas: "rgb(var(--color-canvas) / <alpha-value>)",
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        mint: "rgb(var(--color-mint) / <alpha-value>)",
        sand: "rgb(var(--color-sand) / <alpha-value>)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      boxShadow: {
        soft: "0 10px 40px rgba(9, 19, 26, 0.08)",
        card: "0 20px 60px rgba(9, 19, 26, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
