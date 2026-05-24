/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#fdfbf7',
        charcoal: '#151515',
        beige: '#f1e7d8',
        stone: '#b9b1a6',
        gold: '#d8b66a',
        goldSoft: '#e6c98a',
        midnight: '#0d0d0d',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(17, 17, 17, 0.12)',
        glow: '0 0 30px rgba(216, 182, 106, 0.35)',
        glass: '0 20px 50px rgba(9, 9, 9, 0.25)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(120% 120% at 0% 0%, rgba(216, 182, 106, 0.18), transparent 60%)',
        'soft-gradient':
          'linear-gradient(135deg, rgba(255, 255, 255, 0.75) 0%, rgba(241, 231, 216, 0.9) 40%, rgba(216, 182, 106, 0.25) 100%)',
        'dark-overlay':
          'linear-gradient(135deg, rgba(14, 14, 14, 0.75) 0%, rgba(14, 14, 14, 0.35) 60%, rgba(14, 14, 14, 0.9) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(28px)' },
          '100%': { opacity: 1, transform: 'translateY(0px)' },
        },
        zoomSoft: {
          '0%': { opacity: 0, transform: 'scale(0.98)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        'float-slow': 'float 10s ease-in-out infinite',
        'float-fast': 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 8s ease-in-out infinite',
        'fade-up': 'fadeUp 0.9s ease-out both',
        'zoom-soft': 'zoomSoft 0.9s ease-out both',
      },
    },
  },
  plugins: [],
}

