/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF3E7',
        charcoal: '#2E2E2E',
        emerald: '#2F9D65',
        blueLine: '#2A6AF0',
        redLine: '#E34234'
      },
      fontFamily: {
        'trace-dots': ['KG_Dots', 'sans-serif'],
        'trace-cursive': ['Learning_Curve', 'cursive']
      }
    }
  },
  plugins: []
}
