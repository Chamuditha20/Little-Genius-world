/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Fredoka', 'sans-serif'],
      },
      colors: {
        'brand-blue': '#4DA6FF',
        'brand-green': '#4DFF88',
        'brand-yellow': '#FFD700',
        'brand-purple': '#B388FF',
      }
    },
  },
  plugins: [],
}
