/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAFA",
        mist: "#F9F9F9",
        forest: "#2C4F44",
        forestdeep: "#1F3A32",
        goldtan: "#91805D",
        goldtanlight: "#B3A586",
        ink: "#111111",
        sage: "#7A9B8A",
      },
      fontFamily: {
        slab: ["var(--font-slab)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
