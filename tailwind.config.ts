import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#137fec",
                "background-light": "#f6f7f8",
                "background-dark": "#000000", // Switch to Deep Black for maximum contrast
                "surface-dark": "#0a0a0a",    // Slightly lighter black for cards
                "border-dark": "#1a1a1a",     // Subtle charcoal borders
            },
            fontFamily: {
                display: ["Space Grotesk", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
