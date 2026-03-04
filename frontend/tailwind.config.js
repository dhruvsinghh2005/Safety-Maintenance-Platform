/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3b82f6",
        "primary-glow": "#60a5fa",
        accent: "#06b6d4",
        "background-dark": "#0f172a",
        "surface-dark": "#1e293b",
        "surface-darker": "#020617",
        "neon-green": "#00ff9d",
        "neon-red": "#ff0055",
        "neon-blue": "#00ccff",
      },
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        "neon-blue":
          "0 0 10px rgba(59, 130, 246, 0.5), 0 0 20px rgba(59, 130, 246, 0.3)",
        "neon-red":
          "0 0 10px rgba(239, 68, 68, 0.5), 0 0 20px rgba(239, 68, 68, 0.3)",
        "neon-green":
          "0 0 10px rgba(34, 197, 94, 0.5), 0 0 20px rgba(34, 197, 94, 0.3)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        breathe: "breathe 4s ease-in-out infinite",
        scan: "scan 4s linear infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        breathe: {
          "0%, 100%": {
            transform: "scale(1)",
            boxShadow: "0 0 0 rgba(0,0,0,0)",
          },
          "50%": {
            transform: "scale(1.01)",
            boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)",
          },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(6, 182, 212, 0.2)" },
          "100%": {
            boxShadow:
              "0 0 15px rgba(6, 182, 212, 0.6), 0 0 5px rgba(6, 182, 212, 0.4)",
          },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    "bg-blue-500/10", "bg-green-500/10", "bg-red-500/10", "bg-yellow-500/10",
    "bg-orange-500/10", "bg-purple-500/10",
    "text-blue-400", "text-green-400", "text-red-400", "text-yellow-400",
    "text-orange-400", "text-purple-400",
    "border-blue-500/20", "border-green-500/20", "border-red-500/20",
    "border-yellow-500/20", "border-orange-500/20", "border-purple-500/20",
    "shadow-blue-500/20", "shadow-green-500/20", "shadow-red-500/20",
    "shadow-yellow-500/20",
  ],
};