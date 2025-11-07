// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  // Caminhos onde o Tailwind deve buscar as classes
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Cores da AC Sistema
        "ac-primary": "#FF7F00", // Laranja Vibrante
        "ac-bg": "#FFFFFF", // Branco Limpo
        "ac-text": "#333333", // Cinza escuro para texto
      },
    },
  },
  plugins: [],
};
