/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin-slow 18s linear infinite",
      },
      keyframes: {
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      fontFamily: {
        garamond: ['"EB Garamond"', "serif"],
        "sans-geist": ['"Geist Sans"', "sans-serif"],
        // Geist Mono: Use the name 'Geist Mono' for code/monospace text
        "mono-geist": ['"Geist Mono"', "monospace"],
      },
    },
  },
  // ... other configs
};

export default config; // Export the configuration object
