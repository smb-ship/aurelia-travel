/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6EE', champagne: '#EFE4D0', sand: '#E3D3B8',
        gold: '#A8844A', espresso: '#2B1D14', olive: '#6B6B47',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
