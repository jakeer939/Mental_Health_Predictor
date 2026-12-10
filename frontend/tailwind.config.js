/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B2422',
          900: '#071A18',
          800: '#0F2F2B',
          700: '#163E38',
          600: '#21574F',
        },
        cream: '#F7F6F1',
        sand: '#EDE9DE',
        teal: {
          DEFAULT: '#0E7C6B',
          light: '#1AA18C',
          dark: '#0A5C50',
          wash: '#E3F1ED',
        },
        mint: '#9ADBC6',
        amber: {
          DEFAULT: '#C98A2E',
          wash: '#F8EEDC',
        },
        rose: {
          DEFAULT: '#B85550',
          wash: '#F7E7E5',
        },
        emerald: {
          DEFAULT: '#2F8F68',
          wash: '#E2F2EA',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11, 36, 34, 0.04), 0 12px 32px -12px rgba(11, 36, 34, 0.16)',
        lift: '0 2px 4px rgba(11, 36, 34, 0.05), 0 24px 48px -20px rgba(11, 36, 34, 0.24)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        float: 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
