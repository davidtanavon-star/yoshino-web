/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', '"Inter"', 'sans-serif'],
      },
      colors: {
        cream: '#F8F4EE',
        'cream-dark': '#EDE8DF',
        charcoal: '#1C1C1C',
        'charcoal-mid': '#3A3A3A',
        'charcoal-light': '#6B6B6B',
        gold: '#B8976A',
        'gold-light': '#D4B896',
        'gold-dark': '#8B6E44',
      },
      letterSpacing: {
        widest2: '0.3em',
        widest3: '0.45em',
      },
    },
  },
  plugins: [],
}

