/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef3f2',
          100: '#fde3e1',
          200: '#fbc5c0',
          300: '#f69c91',
          400: '#ed6a5e',
          500: '#e04032',
          600: '#c22c20',
          700: '#a0241a',
          800: '#85231c',
          900: '#71211b',
        },
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(15, 23, 42, 0.25)',
      },
    },
  },
  plugins: [],
};
