/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f8f4ef",
        ink: "#1f2937",
        accent: "#0f766e",
        sunrise: "#f97316"
      }
    }
  },
  plugins: []
};
