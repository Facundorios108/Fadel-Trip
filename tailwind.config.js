/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#259df4",
        "secondary": "#32CD32",
        "ocean-teal": "#008080",
        "ocean-aqua": "#00FFFF",
        "background-light": "#f5f7f8",
        "background-dark": "#101a22",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "header": ["Outfit", "sans-serif"],
        "stats": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "2xl": "2rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
