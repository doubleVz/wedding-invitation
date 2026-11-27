import React from 'react';
import { Wedding } from '../types/database';
import { RomanticPinkTheme } from './RomanticPinkTheme';
import { LuxuryFloralTheme } from './LuxuryFloralTheme';
import { MinimalistTheme } from './MinimalistTheme';

export interface WeddingThemeProps {
  wedding: Wedding;
  guestName: string;
  onOpenRsvp: () => void;
  onScrollToGift: () => void;
}

export const WeddingThemeRenderer: React.FC<WeddingThemeProps> = (props) => {
  const code = props.wedding.template_code || 'VIP-01';

  if (code === 'VIP-03' || code === 'FREE-03') {
    return React.createElement(LuxuryFloralTheme, props);
  }

  if (code === 'VIP-02' || code === 'FREE-04') {
    return React.createElement(MinimalistTheme, props);
  }

  return React.createElement(RomanticPinkTheme, props);
};
