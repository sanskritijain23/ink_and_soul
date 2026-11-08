/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "rgb(var(--color-sage) / <alpha-value>)",
          dark: "rgb(var(--color-sage-dark) / <alpha-value>)",
          ink: "rgb(var(--color-sage-ink) / <alpha-value>)",
        },

        paper: {
          DEFAULT: "rgb(var(--color-paper) / <alpha-value>)",
          card: "rgb(var(--color-paper-card) / <alpha-value>)",
          border: "rgb(var(--color-paper-border) / <alpha-value>)",
        },

        forest: {
          DEFAULT: "rgb(var(--color-forest) / <alpha-value>)",
          light: "rgb(var(--color-forest-light) / <alpha-value>)",
          dark: "rgb(var(--color-forest-dark) / <alpha-value>)",
        },

        clay: {
          DEFAULT: "rgb(var(--color-clay) / <alpha-value>)",
          light: "rgb(var(--color-clay-light) / <alpha-value>)",
          dark: "rgb(var(--color-clay-dark) / <alpha-value>)",
        },

        burgundy: {
          DEFAULT: "rgb(var(--color-burgundy) / <alpha-value>)",
          light: "rgb(var(--color-burgundy-light) / <alpha-value>)",
          dark: "rgb(var(--color-burgundy-dark) / <alpha-value>)",
        },

        ink: {
          DEFAULT: "rgb(var(--color-ink) / <alpha-value>)",
          muted: "rgb(var(--color-ink-muted) / <alpha-value>)",
          brown: "rgb(var(--color-ink-brown) / <alpha-value>)",
        },

        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
        },

        rose: {
          DEFAULT: "rgb(var(--color-rose) / <alpha-value>)",
          dark: "rgb(var(--color-rose-dark) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["DM Sans", "sans-serif"],
        reading: ["Lora", "serif"],
      },
    },
  },
  plugins: [],
}