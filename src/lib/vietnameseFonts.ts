export interface VietnameseFontOption {
  name: string;
  category: 'Script & Thư pháp' | 'Cổ điển (Serif)' | 'Hiện đại (Sans-serif)';
  description: string;
  fallback: 'cursive' | 'serif' | 'sans-serif';
}

export const VIETNAMESE_FONTS: VietnameseFontOption[] = [
  // Script & Calligraphy
  {
    name: 'Dancing Script',
    category: 'Script & Thư pháp',
    description: 'Mềm mại, bay bổng',
    fallback: 'cursive',
  },
  {
    name: 'Great Vibes',
    category: 'Script & Thư pháp',
    description: 'Cổ điển, quý phái',
    fallback: 'cursive',
  },
  {
    name: 'Charm',
    category: 'Script & Thư pháp',
    description: 'Nét bút thanh thoát',
    fallback: 'cursive',
  },
  {
    name: 'Corinthia',
    category: 'Script & Thư pháp',
    description: 'Nét nghiêng lãng mạn',
    fallback: 'cursive',
  },
  {
    name: 'MonteCarlo',
    category: 'Script & Thư pháp',
    description: 'Thư pháp sang trọng',
    fallback: 'cursive',
  },

  // Serif
  {
    name: 'Playfair Display',
    category: 'Cổ điển (Serif)',
    description: 'Trang trọng tạp chí cưới',
    fallback: 'serif',
  },
  {
    name: 'Cormorant Garamond',
    category: 'Cổ điển (Serif)',
    description: 'Thanh lịch, tinh tế',
    fallback: 'serif',
  },
  {
    name: 'Lora',
    category: 'Cổ điển (Serif)',
    description: 'Ấm áp, hài hòa',
    fallback: 'serif',
  },
  {
    name: 'Philosopher',
    category: 'Cổ điển (Serif)',
    description: 'Nét uốn nghệ thuật',
    fallback: 'serif',
  },

  // Sans-serif
  {
    name: 'Be Vietnam Pro',
    category: 'Hiện đại (Sans-serif)',
    description: 'Chuẩn mực, rõ nét',
    fallback: 'sans-serif',
  },
  {
    name: 'Plus Jakarta Sans',
    category: 'Hiện đại (Sans-serif)',
    description: 'Trẻ trung, hiện đại',
    fallback: 'sans-serif',
  },
  {
    name: 'Quicksand',
    category: 'Hiện đại (Sans-serif)',
    description: 'Bo tròn nhẹ nhàng',
    fallback: 'sans-serif',
  },
  {
    name: 'Montserrat',
    category: 'Hiện đại (Sans-serif)',
    description: 'Thanh thoát, hiện đại',
    fallback: 'sans-serif',
  },
];

export function getFontCssFamily(fontName?: string, defaultFallback = 'sans-serif'): string {
  if (!fontName) return defaultFallback;
  const found = VIETNAMESE_FONTS.find((f) => f.name === fontName);
  const fallback = found?.fallback || defaultFallback;
  return `"${fontName}", ${fallback}`;
}

export function getTextSizeScale(size?: 'sm' | 'md' | 'lg'): number {
  if (size === 'sm') return 0.9;
  if (size === 'lg') return 1.15;
  return 1;
}
