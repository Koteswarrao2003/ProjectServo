/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#0EA5A4",
        accent: "#0B1220",
        section: "#EEF4FF",
      },
      boxShadow: {
        soft: "0 16px 36px rgba(37, 99, 235, 0.15)",
      },
    },
  },
  plugins: [],
};
