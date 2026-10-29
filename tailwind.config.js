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
        heading: ['Poppins', 'Kantumruy Pro', 'sans-serif'],
        body: ['Inter', 'Kantumruy Pro', 'sans-serif'],
      },
      colors: {
        electric: {
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
      },
      boxShadow: {
        'violet-glow': '0 0 100px rgba(139, 92, 246, 0.5)',
        'violet-sm': '0 0 25px rgba(139, 92, 246, 0.3)',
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
