/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F4F4F6',
          50: '#FFFFFF',
          100: '#F8F8FA',
          200: '#F4F4F6',
          300: '#EBEBEF',
          400: '#E5E5EA',
          500: '#D1D1D6',
        },
        'deep-red': {
          DEFAULT: '#000000',
          hover: '#1C1C1E',
          light: '#2C2C2E',
          dark: '#000000',
        },
        burgundy: {
          DEFAULT: '#1C1C1E',
          light: '#2C2C2E',
          dark: '#000000',
          glow: 'rgba(0, 0, 0, 0.25)',
        },
        'dark-brown': {
          DEFAULT: '#000000',
          surface: '#111111',
          card: '#1C1C1E',
          border: '#2C2C2E',
          light: '#3A3A3C',
        },
        gold: {
          DEFAULT: '#1C1C1E',
          light: '#636366',
          dark: '#000000',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.08)',
        'luxury-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
        'red-glow': '0 10px 30px -5px rgba(0, 0, 0, 0.4)',
        'gold-glow': '0 10px 30px -5px rgba(0, 0, 0, 0.2)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
