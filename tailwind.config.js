/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#497cff',
        'primary-dark': '#0b1c30',
        'primary-light': '#e5eeff',
        'primary-lighter': '#dce9ff',
        'secondary': '#45464d',
        'secondary-light': '#76777d',
        'border': '#c6c6cd',
        'bg-light': '#f8f9ff',
        'bg-lighter': '#eff4ff',
        'accent-red': '#ba1a1a',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px', letterSpacing: '1.2px' }],
        'sm': ['14px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '24px' }],
        'xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.24px' }],
        '2xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.96px' }],
      },
      boxShadow: {
        'card': '0px 1px 1px rgba(0, 0, 0, 0.05)',
        'elevation-sm': '0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -2px rgba(0, 0, 0, 0.1)',
        'elevation-md': '0px 10px 15px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -4px rgba(0, 0, 0, 0.1)',
        'elevation-lg': '0px 20px 25px -5px rgba(0, 0, 0, 0.1), 0px 8px 10px -6px rgba(0, 0, 0, 0.1)',
        'earth': '10px 10px 100px 50px rgba(24, 42, 104, 0.25)',
      },
      borderRadius: {
        'sm': '12px',
        'md': '16px',
        'lg': '250px',
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(90deg, rgb(248, 249, 255) 0%, rgb(255, 255, 255) 100%)',
      },
      backdropBlur: {
        'sm': '6px',
      },
    },
  },
  plugins: [],
}
