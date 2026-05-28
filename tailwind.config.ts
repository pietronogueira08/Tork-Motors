import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#050505",
        secondary: "#111111",
        "accent-red": "#E60000",
        "accent-red-dark": "#cc0000",
        "surface": "#0a0a0a",
      },
      fontFamily: {
        syncopate: ["var(--font-syncopate)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "red-glow":
          "radial-gradient(ellipse at center, rgba(230,0,0,0.15) 0%, transparent 70%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        shimmer: "shimmer 1.8s ease-in-out infinite",
        marquee: "marquee 20s linear infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            boxShadow:
              "0 0 20px rgba(230,0,0,0.3), 0 0 40px rgba(230,0,0,0.1)",
          },
          "50%": {
            boxShadow:
              "0 0 30px rgba(230,0,0,0.6), 0 0 60px rgba(230,0,0,0.2)",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-33.333%)" },
        },
      },
      boxShadow: {
        "red-glow": "0 0 30px rgba(230,0,0,0.3)",
        "red-glow-lg": "0 0 60px rgba(230,0,0,0.2)",
        "red-glow-sm": "0 0 15px rgba(230,0,0,0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
