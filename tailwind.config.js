/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./app/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          border: "var(--color-border)",
          background: "var(--color-background)",
          foreground: "var(--color-foreground)",
        },
      },
    },
    plugins: [],
  };
  