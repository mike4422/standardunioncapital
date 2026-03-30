/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  
  // ←←← ADD THIS LINE
  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        primary: "#005F9E",
        dark: "#22303B",
        light: "#F4F7FA",
      },
    },
  },
  plugins: [],
};