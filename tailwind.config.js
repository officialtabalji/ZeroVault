/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                // Theme: Deep Navy & Emerald
                background: '#0B0F19', // Deepest navy
                surface: '#111827', // Charcoal surface
                'surface-hover': '#1F2937', // Lighter charcoal

                primary: '#10B981', // Emerald 500
                'primary-hover': '#059669', // Emerald 600

                highlight: '#3B82F6', // Soft Blue

                'text-main': '#F3F4F6', // Gray 100
                'text-muted': '#9CA3AF', // Gray 400

                danger: '#EF4444', // Red 500
                'danger-hover': '#DC2626', // Red 600

                subtle: 'rgba(255, 255, 255, 0.08)', // Subtle border
            },
            borderColor: {
                subtle: 'rgba(255, 255, 255, 0.08)',
            },
            boxShadow: {
                'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
                'glow': '0 0 15px rgba(16, 185, 129, 0.15)',
            }
        },
    },
    plugins: [],
}
