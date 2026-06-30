import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#05070B",
        card: "#10141F",
        neon: "#3B82F6",
        electric: "#8B5CF6",
        cyan: "#22D3EE",
      },
    },
  },
  plugins: [],
};
export default config;
