/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Kantumruy Pro"', 'sans-serif'],
        body: ['Inter', '"Kantumruy Pro"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#09090B',
          900: '#0F1016',
          850: '#14151D',
          800: '#1B1D27',
        },
        electric: {
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
        },
      },
      boxShadow: {
        'glass': '0 1px 0 0 rgba(255, 255, 255, 0.06) inset, 0 20px 40px -20px rgba(0, 0, 0, 0.6)',
        'glow-indigo': '0 0 60px -15px rgba(99, 102, 241, 0.35)',
        'glow-sm': '0 0 24px -6px rgba(99, 102, 241, 0.3)',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        cursor: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(14deg)' },
          '40%': { transform: 'rotate(-10deg)' },
          '60%': { transform: 'rotate(14deg)' },
          '80%': { transform: 'rotate(-4deg)' },
        },
      },
      animation: {
        'gradient-x': 'gradient-x 3s ease infinite',
        float: 'float 4s ease-in-out infinite',
        cursor: 'cursor 0.9s infinite',
        wave: 'wave 2.2s infinite',
      },
    },
  },
  plugins: [],
}
