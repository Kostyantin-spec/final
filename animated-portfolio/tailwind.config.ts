import type {Config} from "tailwindcss"

export default {
  content: [
    "./page/**/*.{js,ts,jsx,tsx}",
    "./foreground/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode : "class",
  theme: {
    extend: {
      colors:{
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "var(--primary)",
        card: "var(--card)",
      }
    },
  },
  plugins: [],
} satisfies Config
