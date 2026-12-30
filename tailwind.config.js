/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        canvas: '#0C1118',
        surface: '#141B24',
        primary: '#E8EEF5',
        muted: '#768696',
        accent: '#5BA4CF',
        cyan: '#5BA4CF',
        evidence: '#B83A3A',
        crimson: '#B83A3A',
        hairline: 'rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
}
