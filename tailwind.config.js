/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: {
          50: '#f8f7f4',
          100: '#ede9e0',
          200: '#d9d1c0',
          300: '#c4b89c',
          400: '#ae9d7a',
          500: '#9a8560',
          600: '#7d6b4d',
          700: '#61533c',
          800: '#453b2b',
          900: '#2b241a',
        }
      }
    },
  },
  plugins: [],
}
