/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <- Make sure this path matches your file structure
  ],
  theme: {
    extend: {
       colors: {
        primary: '#4f46e5',
      },
    },
  },
  plugins: [],
}


