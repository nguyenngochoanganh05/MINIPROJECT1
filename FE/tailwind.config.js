/** @type {import('tailwindcss').Config} */
export default {
  // Kích hoạt chế độ Dark Mode bằng cách thêm class "dark" vào thẻ html/body
  darkMode: "class", 
  
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}