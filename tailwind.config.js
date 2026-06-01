/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        success: '#16A34A',
        error: '#DC2626',
        warning: '#F59E0B',
        background: '#F8FAFC',
        surface: '#FFFFFF',
      },
      borderRadius: {
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}
