/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // פלטת מותג פרימיום — נייבי עמוק (brand) + כתום חשמלי (accent)
        brand: {
          50: '#eef3fb',
          100: '#d6e2f5',
          200: '#b0c6ea',
          300: '#7fa1d9',
          400: '#4c74c2',
          500: '#2f54a6',
          600: '#243f85',
          700: '#1e3269',
          800: '#182751',
          900: '#111c3d',
          950: '#0a1228',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd3',
          200: '#fed7a6',
          300: '#fdba6e',
          400: '#fb9333',
          500: '#f97316',
          600: '#ea5c0b',
          700: '#c2440b',
          800: '#9a3711',
          900: '#7c2f12',
          950: '#431507',
        },
        ink: {
          DEFAULT: '#0d1526',
          soft: '#39445c',
          muted: '#6b7690',
        },
      },
      fontFamily: {
        sans: ['Heebo', 'Assistant', 'system-ui', 'sans-serif'],
        display: ['Rubik', 'Heebo', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 18, 40, 0.04), 0 12px 32px -12px rgba(10, 18, 40, 0.18)',
        'card-hover': '0 8px 20px -6px rgba(10, 18, 40, 0.16), 0 24px 48px -16px rgba(10, 18, 40, 0.28)',
        cta: '0 10px 30px -8px rgba(249, 115, 22, 0.55)',
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 60px -20px rgba(249, 115, 22, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      container: {
        center: true,
        padding: { DEFAULT: '1rem', lg: '2rem' },
        screens: { '2xl': '1200px' },
      },
      backgroundImage: {
        'grid-navy':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.8s ease-out both',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
