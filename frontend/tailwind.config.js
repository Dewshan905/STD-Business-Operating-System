/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        leaf: "#1f7a5a",
        brass: "#b88746",
        coral: "#d95d4f",
        cloud: "#f6f8fb"
      }
    }
  },
  plugins: []
};

