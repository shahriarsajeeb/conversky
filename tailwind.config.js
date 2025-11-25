// tailwind.config.js
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./landing-page/**/*.{js,jsx,ts,tsx,html}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#B8F2C2',
          50:  '#F6FBF9',
          100: '#EEF7F1',
          200: '#DFF3E6',
          300: '#CFEFCB',
          400: '#B8F2C2',
          500: '#A8EAC8',
          600: '#95D9B3',
          700: '#6BB88A',
          800: '#4A9B6F',
          900: '#2D7A53'
        },
        primaryText: '#0B2A1F'
      }
    }
  },
  plugins: []
};
