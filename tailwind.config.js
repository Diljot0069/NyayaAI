/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          50: '#2a2a2a',
          100: '#232323',
          200: '#1d1d1d',
          300: '#171717',
          400: '#121212',
          500: '#0f0f0f',
          600: '#0d0d0d',
          700: '#0a0a0a',
          800: '#080808',
          900: '#050505',
        },
        gold: {
          50: '#fdf9ec',
          100: '#faf0d0',
          200: '#f5e09e',
          300: '#efca5c',
          400: '#e9b433',
          500: '#d99e1f',
          600: '#bc7e18',
          700: '#975d18',
          800: '#7c4a19',
          900: '#6a3e19',
        },
        indigo: {
          soft: '#d99e1f',
        },
        lavender: {
          soft: '#bc7e18',
        },
        blue: {
          mist: '#f5e09e',
        },
        cyan: {
          accent: '#efca5c',
        },
        slate: {
          mist: '#FAFAF8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #0f0f0f, #2a2a2a)',
        'gradient-brand-soft': 'linear-gradient(135deg, rgba(217,158,31,0.08), rgba(188,126,24,0.06))',
        'gradient-midnight': 'linear-gradient(180deg, #0f0f0f 0%, #0a0a0a 100%)',
        'gradient-gold': 'linear-gradient(135deg, #e9b433, #bc7e18)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-in': 'slideIn 0.4s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'blink': 'blink 1s steps(2) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blink: {
          '0%': { opacity: '1' },
          '50%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
