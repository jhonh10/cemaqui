/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,ts}"],
  theme: {
    // Solo estos espacios: cualquier otro valor no genera clase.
    spacing: {
      0: "0",
      25: "2px",
      50: "4px",
      75: "8px",
      100: "12px",
      200: "16px",
      300: "24px",
      400: "32px",
      500: "40px",
      600: "48px",
      700: "64px",
      800: "80px",
      900: "96px",
    },
    extend: {
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        night: "#131209",
        surface: "#1F1F1F",
        raised: "#272727",
        line: "#313131",
        brand: "#FFD000",
        ink: "#FFFFFF",
        muted: "#B5B3A8",
      },
      maxWidth: { copy: "680px", page: "1200px" },
      transitionTimingFunction: {
        weighted: "cubic-bezier(0.22,1,0.36,1)",
      },
    },
  },
  plugins: [],
};
