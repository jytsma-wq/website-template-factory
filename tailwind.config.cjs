/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    relative: true,
    files: [
      "./apps/showcase/app/**/*.{js,ts,jsx,tsx,mdx}",
      "./apps/showcase/components/**/*.{js,ts,jsx,tsx,mdx}",
      "./packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
      "./templates/*/src/**/*.{js,ts,jsx,tsx,mdx}"
    ]
  },
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        paper: "#f8fafc",
        lighthouse: "#2563eb"
      }
    }
  },
  plugins: []
};
