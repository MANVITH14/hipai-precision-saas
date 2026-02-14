module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef8ff",
          100: "#dbeffd",
          500: "#0ea5a0",
          700: "#0b7285"
        },
        healthcare: {
          50: "#f0f9ff",
          100: "#e6f7ff",
          500: "#0ea5a0"
        }
      }
    }
  },
  plugins: []
}
