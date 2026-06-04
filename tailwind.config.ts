/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Nunito', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'cute-xs': ['0.75rem', { lineHeight: '1rem' }],
        'cute-sm': ['0.875rem', { lineHeight: '1.5rem' }],
        'cute-base': ['1rem', { lineHeight: '1.75rem' }],
        'cute-lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'cute-xl': ['1.25rem', { lineHeight: '1.75rem' }],
        'cute-2xl': ['1.5rem', { lineHeight: '2rem' }],
        'cute-3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        'cute-4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      colors: {
        primary: {
          50: '#FFF0F3',
          100: '#FFE0E8',
          200: '#FFC2D4',
          300: '#FFB3C6',
          400: '#FF8FAB',
          500: '#FF6B8A',
          600: '#E84D6D',
          700: '#C93A58',
          800: '#A62D47',
          900: '#8A243C',
        },
        mint: {
          50: '#F0FFF4',
          100: '#DCFFE6',
          200: '#B8FFCF',
          300: '#81C995',
          400: '#5BB87A',
          500: '#3DA663',
        },
        cream: {
          50: '#FFFBF0',
          100: '#FFF5E0',
          200: '#FFEAB8',
          300: '#FFD166',
        },
        sky: {
          50: '#F0F8FF',
          100: '#E0F0FF',
          200: '#7EC8E3',
          300: '#5AB4D5',
        },
        lavender: {
          50: '#F8F0FF',
          100: '#E8D0FF',
          200: '#E8A0BF',
          300: '#D080A8',
        },
        brown: {
          50: '#F5F0EB',
          100: '#E8DDD2',
          200: '#6B5344',
          300: '#4A3728',
        },
      },
      spacing: {
        'cute-1': '0.25rem',
        'cute-2': '0.5rem',
        'cute-3': '0.75rem',
        'cute-4': '1rem',
        'cute-5': '1.25rem',
        'cute-6': '1.5rem',
        'cute-8': '2rem',
        'cute-10': '2.5rem',
        'cute-12': '3rem',
        'cute-16': '4rem',
        'cute-20': '5rem',
        'cute-24': '6rem',
      },
      borderRadius: {
        'cute': '16px',
        'cute-lg': '24px',
        'cute-xl': '32px',
        'cute-2xl': '48px',
        'cute-full': '9999px',
      },
      boxShadow: {
        'cute': '0 4px 14px rgba(255, 143, 171, 0.15)',
        'cute-hover': '0 8px 24px rgba(255, 143, 171, 0.25)',
        'cute-active': '0 2px 8px rgba(255, 143, 171, 0.2)',
        'cute-mint': '0 4px 14px rgba(129, 201, 149, 0.15)',
        'cute-cream': '0 4px 14px rgba(255, 209, 102, 0.15)',
        'cute-sky': '0 4px 14px rgba(126, 200, 227, 0.15)',
        'cute-lavender': '0 4px 14px rgba(232, 160, 191, 0.15)',
        'cute-soft': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'cute-inner': 'inset 0 2px 6px rgba(255, 143, 171, 0.1)',
      },
      backgroundImage: {
        'gradient-cute': 'linear-gradient(135deg, #FF8FAB 0%, #E8A0BF 50%, #81C995 100%)',
        'gradient-hero': 'linear-gradient(135deg, #FFE0E8 0%, #F8F0FF 50%, #F0FFF4 100%)',
        'gradient-card': 'linear-gradient(135deg, #FFFFFF 0%, #FFF0F3 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #FFB3C6 0%, #FFD166 50%, #FF8FAB 100%)',
        'gradient-rainbow': 'linear-gradient(135deg, #FF8FAB 0%, #E8A0BF 25%, #7EC8E3 50%, #81C995 75%, #FFD166 100%)',
      },
      animation: {
        // 浮动动画
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        'float-delay': 'float 4s ease-in-out infinite 1s',
        // 弹跳动画
        'bounce-cute': 'bounceCute 2s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 3s ease-in-out infinite',
        // 旋转动画
        'spin-slow': 'spin 8s linear infinite',
        'spin-reverse': 'spin 12s linear infinite reverse',
        // 摇摆动画
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'wiggle-slow': 'wiggle 2s ease-in-out infinite',
        // 淡入动画
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.5s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.5s ease-out forwards',
        // 滑入动画
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'slide-down': 'slideDown 0.4s ease-out forwards',
        // 缩放动画
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'pulse-cute': 'pulseCute 2s ease-in-out infinite',
        // 花瓣飘落
        'petal-fall': 'petalFall 6s ease-in-out infinite',
        // 闪烁
        'shimmer': 'shimmer 2s linear infinite',
        // 波浪
        'wave': 'wave 2.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        bounceCute: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-4px) scale(1.02)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(3deg)' },
          '75%': { transform: 'rotate(-3deg)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        pulseCute: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10%) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'translateY(50%) rotate(180deg)', opacity: '0.8' },
          '100%': { transform: 'translateY(110%) rotate(360deg)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(5px) translateY(-3px)' },
          '50%': { transform: 'translateX(0) translateY(-5px)' },
          '75%': { transform: 'translateX(-5px) translateY(-3px)' },
        },
      },
      transitionTimingFunction: {
        'cute': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'cute-smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '450': '450ms',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
