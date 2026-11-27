import React from 'react';
import { WeddingThemeProps } from './themeConfig';
import { SharedWeddingLayout } from './SharedWeddingLayout';

export const LuxuryFloralTheme: React.FC<WeddingThemeProps> = (props) => {
  return (
    <SharedWeddingLayout
      {...props}
      palette={{
        accentColor: '#9D174D',
        bgColor: '#FFFBF7',
        surfaceColor: '#FDF2F8',
        subtitleLabel: 'Royal Wedding • Hỷ Sự Trăm Năm',
      }}
    />
  );
};
