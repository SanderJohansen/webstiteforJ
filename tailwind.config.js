/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Clean & clinical palette — swap these to match final branding.
        base: {
          DEFAULT: "#FAFBFC", // near-white page background
          white: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#0E1B2A", // deep navy — headings, dark sections
          soft: "#1A2332",    // charcoal
        },
        brand: {
          DEFAULT: "#12B5A5", // medical teal — primary accent
          dark: "#0E9689",
          light: "#4FD1C4",
        },
        slate: {
          muted: "#5B7186", // supporting text
        },
        nature: "#3DBE7A", // optional "natural/healthy" cue
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};
