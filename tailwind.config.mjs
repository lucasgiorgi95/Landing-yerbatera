/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'mate-primary': '#5a7c65',
        'mate-secondary': '#7d9d86',
        'mate-accent': '#b08968',
        'mate-bg': '#f5f1e8',
        'mate-bg-alt': '#e8dcc4',
        'mate-text': '#3d3d3d',
        'mate-text-light': '#6b6b6b',
        'mate-white': '#fdfbf7',
        // Dark (opcional)
        'mate-dark': '#1a1f1a',
        'mate-dark-card': '#2a342a',
        'mate-dark-text': '#e8dcc4'
      },
      boxShadow: {
        'soft': '0 10px 30px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        'xl': '1rem',
      }
    },
  },
  plugins: [],
};
