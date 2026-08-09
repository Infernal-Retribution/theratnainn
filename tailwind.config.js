/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    borderRadius: {
      none: '0',
      DEFAULT: '0',
      full: '9999px',
    },
    extend: {
      colors: {
        gold: '#BE8C32',
        'gold-light': '#fec566',
        'gold-dark': '#7e5700',
        surface: '#f9f9f9',
        'surface-container': '#eeeeee',
        'on-surface': '#1b1b1b',
        'on-surface-variant': '#4c4546',
        'outline-variant': '#cfc4c5',
      },
      fontFamily: {
        serif: ['"Noto Serif"', 'serif'],
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
