/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    // This is the important part to scan your components for classes
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom colors matching the dark/neon theme of the dashboard
      colors: {
        'neon-purple': '#a855f7',
        'dark-bg': '#10062a',
        'card-bg': '#1e113a',
        'card-border': '#6d28d9',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
