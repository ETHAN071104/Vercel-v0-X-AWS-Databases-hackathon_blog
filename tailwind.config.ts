import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07182f",
        paper: "#f3f8fc",
        accent: "#075f91",
        ocean: "#0b2147",
        ice: "#eef6fb"
      },
      fontFamily: {
        sans: ["Aptos", "Segoe UI", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        matte: "0 30px 90px rgba(11, 33, 71, 0.22)",
        soft: "0 22px 65px rgba(7, 49, 84, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
