/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",      // Nero profondo
        cream: "#F5EEE6",    // Sfondo caldo
        wine: "#6C2E3B",     // Bordeaux narrativo
        night: "#050816",    // Blu notte quasi nero
        sage: "#A8B8A5",     // Verde salvia
      },
      fontFamily: {
        serif: ['"Fraunces"', "serif"],
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
