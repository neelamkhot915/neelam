/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: {
          DEFAULT: '#2B0A2F',
          100: '#F3E4F4',
          200: '#DDB9E0',
          300: '#B87BBE',
          400: '#7A3A82',
          500: '#521F59',
          600: '#3D1442',
          700: '#2B0A2F',
          800: '#1C051F',
          900: '#120310',
        },
        rani: {
          DEFAULT: '#E6196E',
          50: '#FDECF3',
          100: '#FBD0E2',
          200: '#F5559B',
          300: '#E6196E',
          400: '#C0105A',
          500: '#9A0C47',
        },
        marigold: {
          DEFAULT: '#FFA41B',
          50: '#FFF6E6',
          100: '#FFE7BF',
          200: '#FFBE55',
          300: '#FFA41B',
          400: '#E0900F',
          500: '#B3740C',
        },
        peacock: {
          DEFAULT: '#00897B',
          50: '#E4F4F2',
          100: '#B2DFD9',
          200: '#26A69A',
          300: '#00897B',
          400: '#00695E',
          500: '#004D45',
        },
        coral: {
          DEFAULT: '#FF5A4E',
          50: '#FFEDEB',
          100: '#FFD1CD',
          200: '#FF8178',
          300: '#FF5A4E',
          400: '#E04337',
          500: '#B33329',
        },
        ivory: '#FFF7EC',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        weave: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cpath d='M0 6h24M0 12h24M0 18h24M6 0v24M12 0v24M18 0v24' stroke='%232B0A2F' stroke-opacity='0.05' stroke-width='1'/%3E%3C/svg%3E\")",
        'weave-light':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cpath d='M0 6h24M0 12h24M0 18h24M6 0v24M12 0v24M18 0v24' stroke='%23FFF7EC' stroke-opacity='0.06' stroke-width='1'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(43, 10, 47, 0.18)',
        lift: '0 24px 60px -20px rgba(43, 10, 47, 0.4)',
      },
    },
  },
  plugins: [],
};
