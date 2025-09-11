// tailwind.config.js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#39FF14', // neon green
          soft: '#4dff1a', // lighter neon variant
        },
        neon: '#39FF14', // optional alias
      },
      boxShadow: {
        neo: '0 8px 30px rgba(57, 255, 20, 0.25)', // neon green glow
      },
      fontFamily: {
        display: ['Orbitron', 'ui-sans-serif', 'system-ui'],
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
