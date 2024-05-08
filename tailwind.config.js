/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './screens/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        blue: '#034273',
        orange: '#FB6A0F',
        gray: '#8492a6',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
