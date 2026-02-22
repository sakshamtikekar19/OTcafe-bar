/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './menu.html'],
  theme: {
    extend: {
      colors: {
        charcoal: '#1a1a1a',
        'deep-brown': '#2a1f1a',
        gold: '#c9a96e',
        'gold-light': '#e0c891',
        'gold-dark': '#a8843c',
        cream: '#f5f0e8',
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
