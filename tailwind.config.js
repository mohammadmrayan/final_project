/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bfe0ff',
          300: '#93caff',
          400: '#5daaff',
          500: '#2a8cff',
          600: '#136fe6',
          700: '#0b58bf',
          800: '#0b4a99',
          900: '#0b3c7a',
        },
        accent: '#ffb200',
        dark: '#0b3c7a'
      },
      container: { center: true, padding: '1rem' },
      fontFamily: { sans: ['system-ui', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'] }
    },
  },
  plugins: [],
}
