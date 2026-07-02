/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        "primary-dark": "#0F2A6B",
        secondary: "#FBBF24",
        accent: "#F97316",
        "accent-dark": "#EA580C",
      },
    },
  },
  plugins: [],
};
