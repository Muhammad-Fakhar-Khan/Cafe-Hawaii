/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tropical: {
          green: {
            light: '#4ade80',
            DEFAULT: '#15803d',
            dark: '#14532d',
          },
          orange: {
            light: '#fb923c',
            DEFAULT: '#ea580c',
            dark: '#9a3412',
          },
          wood: {
            light: '#b45309',
            DEFAULT: '#78350f',
            dark: '#451a03',
          }
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
