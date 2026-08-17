import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nova: {
          blue: "#2563EB",
          black: "#111111",
          white: "#FFFFFF",
          bg: "#F7F7F5",
          danger: "#DC2626",
          gray: {
            25: "#FCFCFB",
            50: "#F8F8F7",
            100: "#F1F1EF",
            200: "#E8E8E5",
            300: "#D6D6D2",
            400: "#AFAFAA",
            500: "#858580",
            600: "#666661",
            700: "#454542",
            800: "#292927",
            900: "#171716",
            950: "#0D0D0C",
          },
        },
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        nova: "cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [],
};

export default config;
