import React from 'react';
import { WeddingThemeProps } from './themeConfig';
import { SharedWeddingLayout } from './SharedWeddingLayout';

export const MinimalistTheme: React.FC<WeddingThemeProps> = (props) => {
  return (
    <SharedWeddingLayout
      {...props}
      palette={{
        accentColor: '#BE185D',
        bgColor: '#FFFFFF',
        surfaceColor: '#FFF9FA',
        subtitleLabel: 'The Wedding Of',
      }}
    />
  );
};
