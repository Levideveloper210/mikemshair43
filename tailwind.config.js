/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        chocolate: { DEFAULT: '#2A1A12', dark: '#1F140F', light: '#3A241A', soft: '#4A3226' },
        beige: { DEFAULT: '#E9D9C6', light: '#F3E9DC', dark: '#D9C2A8' },
        gold: { DEFAULT: '#C9A86A', light: '#D4B78A', dark: '#A9884D' },
        cream: '#FAF6F0',
        nude: '#E8D5C4'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(42,26,18,0.10)',
        card: '0 8px 24px rgba(42,26,18,0.08)'
      }
    }
  },
  plugins: []
}
