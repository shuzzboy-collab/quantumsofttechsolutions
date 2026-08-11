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
        background: {
          primary: "#0B0B0F",
          secondary: "#14141A",
          tertiary: "#1C1C24",
        },
        purple: {
          primary: "#7C3AED",
          accent: "#A855F7",
          light: "#C084FC",
          glow: "rgba(124, 58, 237, 0.15)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#B8B8C0",
          muted: "#71717A",
        },
        border: {
          DEFAULT: "#2A2A33",
          light: "#3F3F4E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(circle at 50% 20%, rgba(124, 58, 237, 0.18) 0%, rgba(168, 85, 247, 0.05) 40%, rgba(11, 11, 15, 0) 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(20, 20, 26, 0.9) 0%, rgba(28, 28, 36, 0.6) 100%)',
        'purple-gradient': 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #C084FC 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      boxShadow: {
        'purple-glow': '0 0 25px -5px rgba(124, 58, 237, 0.3)',
        'purple-glow-lg': '0 0 50px -10px rgba(168, 85, 247, 0.35)',
        'card': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
