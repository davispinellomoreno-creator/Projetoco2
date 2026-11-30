/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'verde-escuro': '#0B4A1F',
        'verde-medio': '#1F8F1A',
        'verde-limao': '#8ED80B',
        'cinza-claro': '#F4F6F4',
        'cinza-metal': '#6B7280',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(11, 74, 31, 0.04), 0 4px 16px rgba(11, 74, 31, 0.06)',
        'card-hover': '0 2px 4px rgba(11, 74, 31, 0.06), 0 12px 32px rgba(11, 74, 31, 0.10)',
      },
      maxWidth: {
        conteudo: '1200px',
      },
    },
  },
  plugins: [],
};
