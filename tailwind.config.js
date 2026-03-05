/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00ffff',
        secondary: '#ff0080',
        tertiary: '#8000ff',
        accent: '#00ff40',
        dark: '#0a0a0f',
        darker: '#050508',
        'gray-900': '#0f0f14',
        'gray-800': '#1a1a20',
        'gray-700': '#2a2a35',
        'text-gray': '#a0a0b0',
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
