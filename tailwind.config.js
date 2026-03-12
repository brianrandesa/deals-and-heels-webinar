/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        red: {
          primary: '#CC0000',
          dark: '#990000',
          light: '#FF1A1A',
        }
      }
    },
  },
  plugins: [],
}

