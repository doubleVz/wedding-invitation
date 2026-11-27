import React, { useState } from 'react';
import { Heart, MailOpen, Sparkles, Calendar } from 'lucide-react';
import { GateConfig } from '../../types/database';
import { getFontCssFamily } from '../../lib/vietnameseFonts';

interface InvitationGateProps {
  groomName: string;
  brideName: string;
  weddingDate: string;
  defaultCoverUrl: string;
  guestName: string;
  gateConfig?: GateConfig;
  defaultAccentColor?: string;
  contained?: boolean;
  onOpen: () => void;
}

export const InvitationGate: React.FC<InvitationGateProps> = ({
  groomName,
  brideName,
  weddingDate,
  defaultCoverUrl,
  guestName,
  gateConfig,
  defaultAccentColor = '#E11D48',
  contained = false,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const style = gateConfig?.style || 'envelope';
  const coverUrl = gateConfig?.cover_image_url || defaultCoverUrl;
  const subtitle = gateConfig?.subtitle || 'Trân trọng kính mời';
  const coupleTitle = gateConfig?.couple_title || `${groomName} & ${brideName}`;
  const buttonText = gateConfig?.button_text || 'Mở thiệp cưới';
  const buttonColor = gateConfig?.button_color || defaultAccentColor;
  const overlayOpacity = gateConfig?.overlay_opacity ?? 0.55;
  const titleFont = getFontCssFamily(gateConfig?.title_font || 'Great Vibes', 'serif');
  const bodyFont = getFontCssFamily(gateConfig?.body_font || 'Be Vietnam Pro', 'sans-serif');

  const formattedDate = weddingDate.split('-').reverse().join(' . ');

  const handleOpenClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 620);
  };

  return (
    <div
      className={`${
        contained ? 'absolute' : 'fixed'
      } inset-0 z-50 flex items-center justify-center p-4 overflow-hidden transition-opacity duration-500 ${
        isOpening && style === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ fontFamily: bodyFont }}
    >
      {/* Background Cover Photo */}
      <img
        src={coverUrl}
        alt={coupleTitle}
        className="absolute inset-0 w-full h-full object-cover scale-105 blur-[2px]"
      />
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ backgroundColor: `rgba(36, 18, 26, ${overlayOpacity})` }}
      />

      {/* Double-Door / Curtain Split Panels */}
      {(style === 'double-door' || style === 'curtain') && (
        <>
          <div
            className={`absolute inset-y-0 left-0 w-1/2 z-10 transition-transform duration-700 ease-in-out ${
              isOpening ? '-translate-x-full' : 'translate-x-0'
            } ${
              style === 'curtain'
                ? 'bg-gradient-to-r from-rose-primary/80 via-rose-cherry/65 to-rose-surface/40 backdrop-blur-md border-r border-white/40'
                : 'bg-rose-bg/90 border-r-2 border-amber-300/70 shadow-2xl'
            }`}
          />
          <div
            className={`absolute inset-y-0 right-0 w-1/2 z-10 transition-transform duration-700 ease-in-out ${
              isOpening ? 'translate-x-full' : 'translate-x-0'
            } ${
              style === 'curtain'
                ? 'bg-gradient-to-l from-rose-primary/80 via-rose-cherry/65 to-rose-surface/40 backdrop-blur-md border-l border-white/40'
                : 'bg-rose-bg/90 border-l-2 border-amber-300/70 shadow-2xl'
            }`}
          />
        </>
      )}

      {/* Center Invitation Card */}
      <div
        className={`relative z-20 max-w-md w-full bg-white/95 backdrop-blur-md rounded-[32px] p-6 sm:p-9 text-center shadow-2xl border-2 border-rose-cherry/80 space-y-5 transition-all duration-500 ${
          isOpening
            ? style === 'envelope'
              ? '-translate-y-8 scale-105 opacity-0'
              : 'scale-95 opacity-0'
            : 'scale-100 opacity-100'
        }`}
      >
        {/* Top Wax Seal / Emblem */}
        <div className="flex items-center justify-center space-x-3">
          <span className="h-px w-9 bg-rose-cherry" />
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md"
            style={{ backgroundColor: buttonColor }}
          >
            <Heart className="w-6 h-6 fill-white animate-pulse" />
          </div>
          <span className="h-px w-9 bg-rose-cherry" />
        </div>

        {/* Subtitle & Couple Title */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-rose-muted">
            Thiệp Mời Thành Hôn
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold text-rose-dark leading-tight py-1"
            style={{ fontFamily: titleFont }}
          >
            {coupleTitle}
          </h1>
          <p className="text-xs font-medium text-rose-muted flex items-center justify-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" style={{ color: buttonColor }} />
            Save The Date • {formattedDate}
          </p>
        </div>

        {/* Personalized Guest Greeting */}
        <div className="bg-rose-surface/90 rounded-2xl p-4 border border-rose-border space-y-1">
          <p
            className="text-xs uppercase tracking-wider font-semibold"
            style={{ color: gateConfig?.subtitle_color || '#7A5C68' }}
          >
            {subtitle}
          </p>
          <p
            className="text-xl sm:text-2xl font-bold break-words"
            style={{ fontFamily: titleFont, color: buttonColor }}
          >
            {guestName}
          </p>
        </div>

        {/* Open Button */}
        <div className="pt-1 space-y-2">
          <button
            type="button"
            onClick={handleOpenClick}
            className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            style={{
              backgroundColor: buttonColor,
              boxShadow: `0 10px 25px -5px ${buttonColor}66`,
            }}
          >
            <MailOpen className="w-5 h-5" />
            <span>{buttonText}</span>
            <Sparkles className="w-4 h-4" />
          </button>
          <p className="text-[10px] text-rose-muted">
            {style === 'envelope'
              ? 'Chạm để mở phong bì niêm phong & phát nhạc cưới'
              : style === 'double-door'
              ? 'Chạm để mở cánh cửa hạnh phúc'
              : style === 'curtain'
              ? 'Chạm để vén rèm bước vào lễ đường'
              : 'Nhấn để mở thiệp & phát nhạc nền lãng mạn'}
          </p>
        </div>
      </div>
    </div>
  );
};
