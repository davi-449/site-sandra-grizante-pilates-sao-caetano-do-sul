/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f4',
          100: '#e5ebe5',
          200: '#cedbcd',
          300: '#aac1aa',
          400: '#81a181',
          500: '#648564', // Sage Green primary
          600: '#4e6a4e',
          700: '#405540',
          800: '#354535',
          900: '#2d3a2d',
          950: '#181f18',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
