/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef1fd',
          100: '#e2e6fb',
          200: '#c7cef7',
          400: '#7c86ef',
          500: '#5d5ce8',
          600: '#4b3fdb',
          700: '#4534c4',
        },
        ink: '#15161a',
        slate: {
          450: '#8a8fa3',
        },
        savings: '#1a9e6b',
        strike: '#e05a4e',
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
        '3xl': '28px',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(20, 20, 43, 0.04)',
        panel: '0 4px 24px -8px rgba(76, 63, 219, 0.15)',
      },
    },
  },
  plugins: [],
}
