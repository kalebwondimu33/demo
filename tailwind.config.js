/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#29F19C',
          dark: '#0FB373',
        },
        secondary: '#61F2FF',
        'surface-dark': '#101013',
        'surface-muted': '#18181C',
        'surface-soft': '#ECF7F6',
      },
      fontFamily: {
        display: ['system-ui', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 60px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at top, rgba(255,255,255,0.12), transparent 55%), radial-gradient(circle at bottom, rgba(0,0,0,0.9), #050509)',
      },
    },
  },
  plugins: [],
}

