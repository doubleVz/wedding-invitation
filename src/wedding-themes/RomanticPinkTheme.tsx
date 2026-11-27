import React from 'react';
import { WeddingThemeProps } from './themeConfig';
import { SharedWeddingLayout } from './SharedWeddingLayout';

export const RomanticPinkTheme: React.FC<WeddingThemeProps> = (props) => {
  return (
    <SharedWeddingLayout
      {...props}
      palette={{
        accentColor: '#E11D48',
        bgColor: '#FFF9FA',
        surfaceColor: '#FFF0F3',
        subtitleLabel: 'Save The Date • Lễ Thành Hôn',
      }}
    />
  );
};
