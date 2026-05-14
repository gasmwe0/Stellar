/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fdf2f6',
          100: '#fce7f1',
          200: '#f9d0e6',
          300: '#f4a8ce',
          400: '#ec72ab',
          500: '#e04d90',
          600: '#ce2f74',
          700: '#ac215d',
          800: '#8f1f4f',
          900: '#771e46',
        },
        gold: {
          300: '#f0d060',
          400: '#e8c03a',
          500: '#d4a017',
          600: '#b8860b',
        },
        nude: {
          50: '#fdf8f5',
          100: '#faf0e8',
          200: '#f5dfc8',
          300: '#edc9a0',
          400: '#e3ad76',
          500: '#d89255',
        },
        cream: '#fdf9f7',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'fade-up': 'fadeUp 0.8s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glow': '0 0 30px rgba(224, 77, 144, 0.3)',
        'glow-gold': '0 0 30px rgba(212, 160, 23, 0.3)',
        'luxury': '0 20px 60px rgba(0,0,0,0.12), 0 8px 20px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
