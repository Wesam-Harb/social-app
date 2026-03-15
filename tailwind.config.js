/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "selector",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "main-bg": "var(--main-bg)",
        "main-text": "var(--main-text)",
        "card-bg": "var(--color-card)",
        "secondary-text": "var(--secondary-text)",
        "post-bg": "rgb(var(--post-bg) / <alpha-value>)",
        "border-color": "var(--border-color)",
        "link-hover": "var(--link-hover)",
      },
    },
  },
  plugins: [],
};
