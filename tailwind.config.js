/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F3D2E',
          light: '#146B50',
          dark: '#0A2A20',
        },
        emerald: {
          DEFAULT: '#146B50',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E5C868',
          dark: '#B8912A',
        },
        soft: '#F8FAF7',
        ink: '#17231E',
        darkbg: {
          DEFAULT: '#0A1F17',
          card: '#0F2A20',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0F3D2E 0%, #146B50 100%)',
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(15, 61, 46, 0.18)',
        gold: '0 8px 24px -6px rgba(212, 175, 55, 0.35)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        scaleIn: { '0%': { opacity: 0, transform: 'scale(0.96)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out both',
        slideUp: 'slideUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        scaleIn: 'scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
}
