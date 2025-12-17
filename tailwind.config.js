/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffcc00",
        primaryDark: "#e6b800",
        deleteRed: "#ff4d4f",
        deleteRedDark: "#e04344",
        completedGreen: "#52c41a",
        pendingRed: "#f5222d",
        textDark: "#333333",
        textMedium: "#555555",
        bgLight: "#f8f8f8"
      }
    }
  },
  plugins: []
};
