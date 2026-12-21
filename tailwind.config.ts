import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        stvc: {
          red: "#e5302b",
          green: "#0f5a35",
          "green-dark": "#0a4327",
          gold: "#c9a227",
          cream: "#f8f4e8",
          ink: "#1b1b18",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
