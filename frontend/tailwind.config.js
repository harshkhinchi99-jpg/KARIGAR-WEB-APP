/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette -- change once here, reflects everywhere in the app
        karigar: {
          orange: "#FF7A00", // Primary accent (from design doc)
          orangeDark: "#E56A00", // Hover/pressed state
          teal: "#0F766E", // Trust / verified badge color
          ink: "#1A1A1A", // Main text color
          slate: "#6B7280", // Secondary/muted text
          cream: "#FAF8F5", // Page background
        },
      },
      fontFamily: {
        // Display font for headings -- bold, modern, trustworthy
        display: ["Poppins", "sans-serif"],
        // Body font for paragraphs/UI text -- clean and readable
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
