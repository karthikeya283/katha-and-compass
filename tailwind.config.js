/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#F8F3E9', deep: '#EFE7D6' },
        forest: { DEFAULT: '#1F3A2E', dark: '#142720', soft: '#2E5441' },
        terracotta: { DEFAULT: '#B5603F', soft: '#D08A69' },
        gold: { DEFAULT: '#C2A15A', soft: '#E3CF9C' },
        ink: '#211d18',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { label: '0.28em' },
    },
  },
  plugins: [],
}
