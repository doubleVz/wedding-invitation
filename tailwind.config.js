/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          bg: '#FFF9FA',       // Nền chính (Trắng phớt hồng siêu nhẹ)
          surface: '#FFF0F3',  // Nền phụ / Card (Hồng phấn pastel)
          primary: '#E11D48',  // Màu nhấn chính (Hồng cánh sen lãng mạn)
          accent: '#F43F5E',   // Hồng rực rỡ
          cherry: '#FBCFE8',   // Hồng anh đào
          border: '#FFE4E6',   // Màu viền cánh hồng
          dark: '#3F2E36',     // Màu chữ chính (Nâu trầm ấm áp)
          muted: '#7A5C68',    // Màu chữ phụ
        },
        gold: {
          vip: '#D97706',      // Vàng ánh kim huy hiệu VIP
          light: '#F59E0B',
          soft: '#FEF3C7',
          border: '#FDE68A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'romantic': '0 4px 20px -2px rgba(225, 29, 72, 0.08), 0 2px 6px -1px rgba(225, 29, 72, 0.04)',
        'romantic-lg': '0 10px 30px -4px rgba(225, 29, 72, 0.12), 0 4px 10px -2px rgba(225, 29, 72, 0.06)',
      }
    },
  },
  plugins: [],
}
