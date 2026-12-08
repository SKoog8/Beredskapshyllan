import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Skafferipalett: nästan svart grönt för text, olivgrönt som huvudfärg,
        // beredskapsgult för accenter och rostrött för varningar.
        ink: "#1c231f",
        olive: { DEFAULT: "#3d5a3a", dark: "#2c4329", light: "#567a52" },
        amber: { DEFAULT: "#f2b632", dark: "#d99a12" },
        rust: { DEFAULT: "#b5502b", dark: "#8f3d1f" },
        canvas: { DEFAULT: "#f4efe4", dark: "#e3dccb" },
        // Ljusa toner för kort och faktarutor
        moss: "#e4ebdc",
        straw: "#fbf0d2",
        brick: "#f6e2d8",
        fog: "#e6ebee",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
