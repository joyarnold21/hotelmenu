/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        hotel: {
          bg: '#12100f',
          card: '#1e1b1a',
          accent: '#d4af37',
          soft: '#fff8f0',
          rich: '#3c2b2b'
        }
      },
      boxShadow: {
        glow: '0 20px 50px rgba(212, 175, 55, 0.18)'
      }
    }
  },
  plugins: []
};
