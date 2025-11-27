/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',    // Azul corporativo
        secondary: '#7c3aed',  // Morado
        success: '#10b981',    // Verde
        dark: '#111827',       // Gris oscuro
        light: '#f9fafb',      // Gris muy claro
      },
    },
  },
  plugins: [],
}