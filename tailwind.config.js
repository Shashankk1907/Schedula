/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-newsreader)", "serif"],
      },
      colors: {
        stone: {
          50: '#faf9f8',
          100: '#f5f4f1',
          200: '#e8e5df',
          300: '#d5d1c8',
          400: '#b8b2a7',
          500: '#9c9589',
          600: '#847c71',
          700: '#6c655d',
          800: '#5a544d',
          900: '#4d4843',
        },
        navy: {
          50: '#f2f6fa',
          100: '#e1ecf4',
          200: '#c8dbed',
          300: '#a1c2e1',
          400: '#739fd1',
          500: '#5282c1',
          600: '#3e65a5',
          700: '#325186',
          800: '#2b446f',
          900: '#263a5d',
          950: '#1a253d',
        },
      },
    },
  },
  plugins: [],
};