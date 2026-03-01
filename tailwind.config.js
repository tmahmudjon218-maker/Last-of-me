/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#1e1b4b',
        },
        gold: { 400: '#fbbf24', 500: '#f59e0b' },
        jade: { 400: '#34d399', 500: '#10b981' },
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'glow':  'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp .4s ease-out',
        'pop': 'pop .3s cubic-bezier(.36,.07,.19,.97)',
      },
      keyframes: {
        float:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        glow:    { from: { boxShadow: '0 0 10px #6366f155' }, to: { boxShadow: '0 0 25px #6366f199' } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'none' } },
        pop:     { '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.15)' }, '100%': { transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
};
