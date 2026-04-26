/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 12px 40px rgba(14, 165, 233, 0.18)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top right, rgba(14,165,233,0.18), transparent 28%), radial-gradient(circle at left center, rgba(16,185,129,0.14), transparent 24%)"
      }
    }
  },
  plugins: []
};
