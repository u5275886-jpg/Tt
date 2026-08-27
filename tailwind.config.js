/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ff: {
          gold: '#FFB800',
          orange: '#FF5500',
          dark: '#0B0E14',
          card: '#151921',
          border: '#232A36',
          cyan: '#00F0FF',
          accent: '#FF2E4C'
        }
      }
    },
  },
  plugins: [],
}
