/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a', // Deep Blue/Black
        secondary: '#1e293b', // Slate 800
        accent: '#3b82f6', // Neon Blue
        'accent-hover': '#2563eb',
        dark: '#020617', // Background
        'movie-black': '#0b0c15', // Cinematic black
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}

