/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                brand: {
                    cream: '#F4F1EA',
                    paper: '#FDFCFB',
                    gold: '#E6B352',
                }
            }
        },
    },
    plugins: [],
}