/** @type {import('tailwindcss').Config} */
module.exports = {
  // Ini penting agar Tailwind memindai folder app kamu
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
