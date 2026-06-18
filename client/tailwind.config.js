export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: '#C9607A',
        rose: '#8B1A4A',
        card: 'rgba(255,255,255,0.03)',
        border: 'rgba(255,255,255,0.06)',
        muted: 'rgba(255,255,255,0.3)',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
      animation: {
        'pulse-slow': 'pulseSlow 8s ease-in-out infinite',
        'pulse-slower': 'pulseSlow 12s ease-in-out infinite reverse',
      },
    },
  },
  plugins: [],
};
