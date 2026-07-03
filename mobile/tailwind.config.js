/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2979FF",
          light: "#6B9FFF",
          dark: "#1565C0",
          soft: "#BBDEFB",
          accent: "#00E5FF",
        },
        secondary: {
          DEFAULT: "#7B2FF7",
          light: "#9C5FFF",
          dark: "#4A00E0",
        },
        surface: {
          DEFAULT: "#0F1A2E",
          light: "#1A2840",
          dark: "#060B18",
          card: "#121E34",
          elevated: "#1E2E48",
        },
        foreground: "#FFFFFF",
        "muted-foreground": "#8FA8C8",
        "subtle-foreground": "#4A6080",
      },
    },
  },
  plugins: [],
};
