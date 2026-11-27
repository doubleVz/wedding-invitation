import React from 'react';
import { Heart, MailOpen, Sparkles, Calendar } from 'lucide-react';

interface EnvelopeCoverProps {
  groomName: string;
  brideName: string;
  weddingDate: string;
  coverImageUrl: string;
  guestName: string;
  accentColor?: string;
  onOpen: () => void;
}

export const EnvelopeCover: React.FC<EnvelopeCoverProps> = ({
  groomName,
  brideName,
  weddingDate,
  coverImageUrl,
  guestName,
  accentColor = '#E11D48',
  onOpen,
}) => {
  const formattedDate = weddingDate.split('-').reverse().join(' . ');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rose-bg overflow-hidden animate-in fade-in duration-300">
      {/* Blurred romantic background photo */}
      <img
        src={coverImageUrl}
        alt={`${groomName} & ${brideName}`}
        className="absolute inset-0 w-full h-full object-cover scale-105 blur-sm brightness-[0.45]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-rose-dark/60 via-black/40 to-rose-dark/80" />

      {/* Envelope Card */}
      <div className="relative z-10 max-w-md w-full bg-white/95 backdrop-blur-md rounded-[32px] p-7 sm:p-10 text-center shadow-2xl border-2 border-rose-cherry/70 space-y-6">
        {/* Decorative top emblem */}
        <div className="flex items-center justify-center space-x-3">
          <span className="h-px w-10 bg-rose-cherry" />
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md"
            style={{ backgroundColor: accentColor }}
          >
            <Heart className="w-6 h-6 fill-white animate-pulse" />
          </div>
          <span className="h-px w-10 bg-rose-cherry" />
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-rose-muted">
            Thiệp Mời Thành Hôn
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark leading-tight">
            {groomName} <span style={{ color: accentColor }}>&</span> {brideName}
          </h1>
          <p className="text-xs font-medium text-rose-muted flex items-center justify-center gap-1.5 pt-1">
            <Calendar className="w-3.5 h-3.5" style={{ color: accentColor }} />
            Save The Date • {formattedDate}
          </p>
        </div>

        {/* Personalized Guest Greeting Box */}
        <div className="bg-rose-surface/85 rounded-2xl p-4 border border-rose-border space-y-1">
          <p className="text-[11px] uppercase tracking-wider text-rose-muted font-medium">
            Trân trọng kính mời
          </p>
          <p
            className="font-serif text-xl sm:text-2xl font-bold break-words"
            style={{ color: accentColor }}
          >
            {guestName}
          </p>
        </div>

        {/* Open Invitation Button */}
        <div className="pt-1 space-y-2.5">
          <button
            type="button"
            onClick={onOpen}
            className="w-full py-4 px-6 rounded-full text-sm sm:text-base font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center space-x-2"
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 10px 25px -5px ${accentColor}66`,
            }}
          >
            <MailOpen className="w-5 h-5" />
            <span>Mở Thiệp Mời</span>
            <Sparkles className="w-4 h-4" />
          </button>
          <p className="text-[11px] text-rose-muted">
            Nhấn để mở thiệp & phát nhạc nền lãng mạn
          </p>
        </div>
      </div>
    </div>
  );
};
