import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Burgundy & Gold · Beauty Law palette
        ivory: {
          DEFAULT: "#FFFFFF",
          50: "#FFFFFF",
        },
        milk: {
          DEFAULT: "#FAF7F2",
          100: "#FAF7F2",
          200: "#F5F1EA",
        },
        beige: {
          DEFAULT: "#F3EAD9",
          100: "#F3EAD9",
          200: "#EADCC3",
          300: "#DCC9A6",
        },
        burgundy: {
          DEFAULT: "#7B1F2E",
          100: "#F5E4E7",
          200: "#E8C3C9",
          400: "#B85A6A",
          500: "#9B2436",
          600: "#7B1F2E",
          700: "#5A1D28",
          800: "#3D1A1F",
          900: "#2A1518",
        },
        gold: {
          DEFAULT: "#C9A961",
          100: "#F5EBD6",
          200: "#E8D5A7",
          500: "#C9A961",
          600: "#B8935A",
          700: "#9C7A45",
        },
        ink: {
          DEFAULT: "#2E2A2B",
          900: "#1F1B1C",
          700: "#2E2A2B",
          500: "#6B6466",
          300: "#B8B0B2",
          100: "#E8E2E3",
        },
        gray: {
          50:  "#F8F8F8",
          100: "#F2F2F2",
          200: "#E8E8E8",
          300: "#D0D0D0",
          400: "#A8A8A8",
          500: "#808080",
          600: "#606060",
          700: "#484848",
          800: "#303030",
          900: "#1A1A1A",
        },
      },
      fontFamily: {
        display: ["var(--font-display-active)", "Georgia", "serif"],
        sans: ["var(--font-sans-active)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 5.5vw, 5.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4vw, 4rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.35rem, 2.2vw, 1.85rem)", { lineHeight: "1.25", letterSpacing: "-0.005em" }],
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "18px",
        xl: "24px",
        "2xl": "32px",
      },
      boxShadow: {
        soft: "0 2px 10px rgba(42, 21, 24, 0.05), 0 1px 3px rgba(42, 21, 24, 0.04)",
        medium: "0 10px 30px rgba(42, 21, 24, 0.08), 0 2px 8px rgba(42, 21, 24, 0.05)",
        elevated: "0 24px 60px rgba(42, 21, 24, 0.14), 0 6px 16px rgba(42, 21, 24, 0.08)",
        focus: "0 0 0 3px rgba(123, 31, 46, 0.18)",
        gold: "0 8px 24px rgba(201, 169, 97, 0.28)",
      },
      spacing: {
        section: "clamp(4rem, 8vw, 8rem)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
