/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        bf: {
          50: '#f0f4ff',
          100: '#dce4ff',
          200: '#bfcfff',
          300: '#92a9ff',
          400: '#6078ff',
          500: '#3a4df5',
          600: '#1e2fe0',
          700: '#161fb5',
          800: '#161d93',
          900: '#171b74',
          950: '#0a0b2e',
        },
        neon: {
          blue: '#00f0ff',
          purple: '#bc13fe',
          pink: '#ff00aa',
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'hammer': 'hammer 0.6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        hammer: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(-25deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}