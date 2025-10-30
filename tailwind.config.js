/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#0A1F44',
        'primary-dark': '#061530',
        'navy': '#0D2847',
        'navy-light': '#1A3A5C',
        'gold': '#D4AF37',
        'gold-light': '#F4D03F',
        'gold-dark': '#B8941E',
        dark: '#0A0E1A',
        light: '#F5F5F5',
      },
    },
  },
  plugins: [],
};
