import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#F5F7F1",
        moss: "#A7D75B",
        lime: "#D2F279",
        mist: "#181B17",
        clay: "#FFAA78",
        sand: "#0D0E0C",
      },
      boxShadow: {
        card: "0 12px 32px rgba(0, 0, 0, 0.24)",
        lift: "0 18px 42px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
