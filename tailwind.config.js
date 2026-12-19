/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#2D4A22',
        forestdeep: '#263F1D',
        leaf: '#5A8A35',
        copper: '#C87533',
        rust: '#8B4513',
        soil: '#1C1613',
        soil2: '#2A2320',
        cream: '#F5F0E8',
        parchment: '#EDE4D8',
        tan: '#C9B79C',
        ink: '#1A1512',
        stone: '#7A706A',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
      },
      maxWidth: {
        wide: '72rem',
      },
    },
  },
  plugins: [],
}
