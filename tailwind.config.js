/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kawaiOrange: "#FF5F00",
        kawaiBlack: "#0A0A0A",
        kawaiWhite: "#FFFFFF",
        kawaiPink: "#FF007F",
      },
      animation: {
        'blink': 'blink 0.8s step-end infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        blink: { '50%': { opacity: '0' } },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}