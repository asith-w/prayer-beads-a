/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#FAF8F4',
        sand: '#F2EEE6',
        'sand-dark': '#EAE3D6',
        sage: '#3D4F41',
        'sage-hover': '#2E3D31',
        hairline: '#E5DFD3',
        charcoal: '#1F2421',
        stone: '#5E655E',
        gold: '#B89655',
        'gold-soft': '#F4EDE0',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 35px -10px rgba(31, 36, 33, 0.08)',
        float: '0 18px 40px -12px rgba(61, 79, 65, 0.25)',
      },
    },
  },
  plugins: [],
};
