import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "hsl(var(--brand-50))",
          100: "hsl(var(--brand-100))",
          500: "hsl(var(--brand-500))",
          600: "hsl(var(--brand-600))",
        },
        surface: "hsl(var(--surface))",
        text: "hsl(var(--text))",
        border: "hsl(var(--border))",
        danger: "hsl(var(--danger))",
      },
      borderRadius: {
        xl: "var(--radius-xl)",
        md: "var(--radius-md)",
      },
    },
  },
  plugins: [],
} satisfies Config;
