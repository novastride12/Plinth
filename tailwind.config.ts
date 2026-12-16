import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        lift: "var(--bg-lift)",
        glass: "var(--glass)",
        "glass-border": "var(--glass-border)",
        brass: "var(--accent-brass)",
        teal: "var(--accent-teal)",
        coral: "var(--alert-coral)",
        ink: "var(--text)",
        muted: "var(--text-muted)",
      },
      borderRadius: { card: "var(--radius-card)" },
      backdropBlur: { glass: "var(--blur-glass)" },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "Arial", "sans-serif"],
        mono: ["var(--font-numeric)", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
