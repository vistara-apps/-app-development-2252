/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(120, 20%, 97%)',
        eco: 'hsl(142, 76%, 36%)',
        text: 'hsl(140, 10%, 15%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(32, 95%, 55%)',
        impact: 'hsl(204, 100%, 40%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(140, 5%, 45%)',
        primaryHover: 'hsl(142, 76%, 30%)',
        surfaceGlass: 'hsla(0, 0%, 100%, 0.7)',
      },
      borderRadius: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(140, 10%, 15%, 0.08)',
        'glass': '0 8px 32px hsla(0, 0%, 0%, 0.1)',
        'button': '0 2px 8px hsla(142, 76%, 36%, 0.2)',
        'cardHover': '0 8px 24px hsla(140, 10%, 15%, 0.12)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
        'xl': '32px',
        'xs': '4px',
        '2xl': '48px',
      },
      animation: {
        'pulse-scale': 'pulse-scale 2s infinite',
        'count-up': 'count-up 1s ease-out',
        'slide-up': 'slide-up 0.25s ease-out',
      },
      keyframes: {
        'pulse-scale': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        'count-up': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}