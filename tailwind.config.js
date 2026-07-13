/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "400px",
      },
      colors: {
        // Brand indigo — buttons, active price, badges, selected borders/chips.
        brand: {
          50: "#eef1ff",
          100: "#e0e5ff",
          200: "#c6ccff",
          300: "#a3abff",
          400: "#7f86f8",
          500: "#5b60ea",
          600: "#474bd6",
          700: "#3a3db4",
          800: "#302f8f",
          900: "#2b2b73",
        },
        // Review-panel surface + hairline.
        panel: {
          DEFAULT: "#eef3fc",
          border: "#dbe4f5",
        },
        ink: "#1f2a37",
        muted: "#6b7280",
        subtle: "#9aa4b2",
        strike: "#9ca3af",
        success: "#2f9e44",
      },
      borderRadius: {
        card: "0.875rem", // 14px
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)",
        panel: "0 1px 2px rgba(16, 24, 40, 0.04)",
      },
    },
  },
  plugins: [],
};
