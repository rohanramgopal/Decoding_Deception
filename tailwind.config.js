/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        linkedin: {
          bg: '#F3F2EF',
          darkBg: '#1D2226',
          card: '#FFFFFF',
          darkCard: '#1D2226',
          text: '#000000e6',
          darkText: '#FFFFFFe6',
          muted: '#00000099',
          darkMuted: '#FFFFFF99',
          primary: '#0A66C2',
          darkPrimary: '#70B5F9',
          border: '#00000014',
          darkBorder: '#FFFFFF14',
          hover: '#00000014',
          darkHover: '#FFFFFF14',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
