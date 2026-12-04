/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#22314C',
          charcoal: '#182438',
          blue: '#22314C',
          indigo: '#2457A6',
          coral: '#EE5543',
          'accent-text': 'var(--accent-text)',
          slate: '#526174',
          light: '#FAFCFE',
          canvas: '#F5F7FA',
          border: '#DCE3EA',
          focus: '#2457A6',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'screen-xl': '1200px',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.no-scrollbar': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
        },
        '.no-scrollbar::-webkit-scrollbar': {
          display: 'none',
        },
      });
    },
  ],
}
