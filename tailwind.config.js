/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Clash Display', 'sans-serif'],
        'sans': ['Satoshi', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#FF6B35',
        secondary: '#F7931E',
        accent: {
          DEFAULT: '#00D9FF',
          bright: '#33E3FF',
        },
        background: '#0A0A0A',
        surface: '#141414',
        border: '#2A2A2A',
        text: {
          DEFAULT: '#F5F5F5',
          muted: '#9CA3AF',
        },
        success: '#10B981',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
