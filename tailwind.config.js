/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EF',
          200: '#F3EDE1',
        },
        sand: {
          100: '#F1E9DC',
          200: '#E7DBC7',
          300: '#D8C7A9',
        },
        forest: {
          500: '#4A6650',
          600: '#3A5341',
          700: '#2E4234',
          800: '#22332A',
          900: '#182620',
        },
        clay: {
          400: '#C4885B',
          500: '#B0713F',
        },
        charcoal: '#33302B',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7.5xl': '84rem',
      },
    },
  },
  plugins: [],
};
