/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ["Poppins", "sans-serif"], // new default
            },
            colors: {
                brandBlue: "#0044cc",
                brandOrange: "#ff6600",
                brandGray: "#f5f5f5",
                SeashellWhite: "#FFF5F2",
                LightRose: "#F5BABB",
                DesaturatedTeal: "#568F87",
                DeepForestGreen: "#064232"
            },
        },
    },
    plugins: [],
};
