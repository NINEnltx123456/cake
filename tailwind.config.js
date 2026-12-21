module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        stvc: { red: "#e8312f", green: "#0f5132", gold: "#c9a24a", cream: "#f8f4e8", ink: "#1b2a22" },
      },
      fontFamily: { sans: ["var(--font-prompt)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
