/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#fbf9f5',
        ink: '#1d1b19',
        soft: '#6b655e',
        line: '#e8e2d8',
        brandY: '#ffe380',
        brandB: '#bfe0e3',
        wa: '#146c43',
      },
    },
  },
  plugins: [],
};
