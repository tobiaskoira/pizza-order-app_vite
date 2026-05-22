/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    fontFamily: {
      pizza: ["Roboto Mono", "monospace"],
      sans: ["Poppins", "sans-serif"],
    },
    extend: {},
  },
  plugins: [],
}

