/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6EF",
        champagne: {
          DEFAULT: "#D9BE8F",
          light: "#E9D9B9",
          dark: "#B8965F",
        },
        emerald: {
          DEFAULT: "#0E4A38",
          deep: "#093329",
        },
        maroon: {
          DEFAULT: "#5C0E1F",
          deep: "#3D0714",
        },
        royal: {
          DEFAULT: "#122B4D",
          deep: "#0A1B33",
        },
        sandstone: "#C9A984",
        antiquegold: "#AD8A4E",
        ink: "#1B1712",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'Jost'", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at 50% 30%, rgba(217,190,143,0.25), transparent 60%)",
        shimmer:
          "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.55) 40%, rgba(255,241,209,0.85) 50%, rgba(255,255,255,0.55) 60%, transparent 80%)",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(27, 23, 18, 0.35)",
        gold: "0 10px 40px -10px rgba(173, 138, 78, 0.45)",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
