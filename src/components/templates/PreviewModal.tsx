import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Smartphone,
  Monitor,
  Crown,
  Heart,
  Sparkles,
  Calendar,
  MapPin,
  QrCode,
  Music,
  Send,
  ExternalLink,
} from 'lucide-react';
import { Template } from '../../types/database';
import { SEED_COUPLES } from '../../lib/seedData';

interface PreviewModalProps {
  template: Template | null;
  onClose: () => void;
  onUseTemplate: (template: Template) => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  template,
  onClose,
  onUseTemplate,
}) => {
  const [viewMode, setViewMode] = useState<'mobile' | 'desktop'>('mobile');

  if (!template) return null;

  const isVip = template.tier === 'vip';
  const primaryColor = template.theme_config?.primaryColor || '#E11D48';
  const secondaryColor = template.theme_config?.secondaryColor || '#FFF0F3';
  const sampleCouple = SEED_COUPLES[0];

  return (
    <div className="fixed inset-0 z-50 bg-rose-dark/70 backdrop-blur-sm flex flex-col animate-in fade-in duration-200">
      {/* Top Toolbar */}
      <div className="bg-white border-b border-rose-border px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        {/* Left: Template Info */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-rose-muted hover:text-rose-primary hover:bg-rose-surface transition-colors"
            aria-label="Đóng xem trước"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-sm sm:text-base text-rose-dark">
                {template.name}
              </span>
              {isVip ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  VIP
                </span>
              ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-surface text-rose-primary border border-rose-cherry">
                  <Heart className="w-3 h-3 mr-1 fill-rose-primary" />
                  Miễn phí
                </span>
              )}
            </div>
            <p className="text-[11px] text-rose-muted hidden sm:block">
              Mã mẫu: {template.code} • Phong cách: {template.category}
            </p>
          </div>
        </div>

        {/* Center: Viewport Switcher */}
        <div className="flex items-center bg-rose-surface p-1 rounded-xl border border-rose-border">
          <button
            onClick={() => setViewMode('mobile')}
            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'mobile'
                ? 'bg-white text-rose-primary shadow-sm'
                : 'text-rose-muted hover:text-rose-dark'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 mr-1.5" />
            Điện thoại
          </button>
          <button
            onClick={() => setViewMode('desktop')}
            className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'desktop'
                ? 'bg-white text-rose-primary shadow-sm'
                : 'text-rose-muted hover:text-rose-dark'
            }`}
          >
            <Monitor className="w-3.5 h-3.5 mr-1.5" />
            Máy tính
          </button>
        </div>

        {/* Right: Open Full Demo & Use Template CTA */}
        <div className="flex items-center space-x-2">
          <Link
            to={`/thiep/quoc-viet-nhu-y?template=${template.code}&to=Anh+Minh+Ho%C3%A0ng`}
            onClick={onClose}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 border border-rose-border transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
            Xem toàn trang
          </Link>

          <button
            onClick={() => {
              onClose();
              onUseTemplate(template);
            }}
            className="inline-flex items-center px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 transition-all"
          >
            <Sparkles className="w-4 h-4 mr-1.5" />
            Dùng mẫu này
          </button>
        </div>
      </div>

      {/* Preview Viewport Stage */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
        <div
          className={`bg-white transition-all duration-300 overflow-hidden shadow-2xl border border-rose-border ${
            viewMode === 'mobile'
              ? 'w-full max-w-[390px] rounded-[38px] border-[8px] border-rose-dark/90'
              : 'w-full max-w-5xl rounded-2xl'
          }`}
        >
          {/* Simulated Invitation Content styled with Template Theme */}
          <div className="overflow-y-auto max-h-[82vh]" style={{ backgroundColor: secondaryColor }}>
            {/* Hero Cover */}
            <div className="relative h-80 sm:h-96 flex items-center justify-center text-center text-white overflow-hidden">
              <img
                src={template.preview_image_url}
                alt={template.name}
                className="absolute inset-0 w-full h-full object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

              {/* Floating music icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-rose-primary flex items-center justify-center shadow">
                <Music className="w-4 h-4" />
              </div>

              <div className="relative z-10 px-4 space-y-3">
                <span className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-xs font-medium">
                  Trân trọng kính mời: <strong className="text-pink-200">Anh Minh Hoàng</strong>
                </span>
                <p className="text-[11px] uppercase tracking-[0.25em] text-pink-100">
                  Save The Date
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                  {sampleCouple.groom_name} & {sampleCouple.bride_name}
                </h2>
                <p className="text-xs text-white/90">
                  20 Tháng 11 Năm 2026 • TP. Hồ Chí Minh
                </p>
              </div>
            </div>

            {/* Couple Intro */}
            <div className="p-6 sm:p-10 bg-white text-center space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: primaryColor }}>
                  Cặp đôi hạnh phúc
                </span>
                <h3 className="font-serif text-2xl font-bold text-rose-dark mt-1">
                  Lời Ngỏ Yêu Thương
                </h3>
                <p className="text-xs text-rose-muted max-w-lg mx-auto mt-2 leading-relaxed">
                  {sampleCouple.opening_message}
                </p>
              </div>

              <div className={`grid gap-4 ${viewMode === 'desktop' ? 'grid-cols-2 max-w-2xl mx-auto' : 'grid-cols-1'}`}>
                <div className="p-4 rounded-2xl border border-rose-border bg-rose-bg/70 space-y-1.5">
                  <img
                    src={sampleCouple.groom_info.avatar_url}
                    alt="Chú rể"
                    className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-white shadow"
                  />
                  <p className="text-[10px] uppercase font-bold text-rose-muted">Chú rể</p>
                  <p className="font-serif text-lg font-bold text-rose-dark">
                    {sampleCouple.groom_info.full_name}
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-rose-border bg-rose-bg/70 space-y-1.5">
                  <img
                    src={sampleCouple.bride_info.avatar_url}
                    alt="Cô dâu"
                    className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-white shadow"
                  />
                  <p className="text-[10px] uppercase font-bold text-rose-muted">Cô dâu</p>
                  <p className="font-serif text-lg font-bold text-rose-dark">
                    {sampleCouple.bride_info.full_name}
                  </p>
                </div>
              </div>
            </div>

            {/* Countdown Banner */}
            <div className="p-6 text-center text-white space-y-3" style={{ backgroundColor: primaryColor }}>
              <p className="text-xs uppercase tracking-widest opacity-90">Đếm ngược tới giờ G</p>
              <div className="flex justify-center gap-3">
                {[
                  { val: '128', label: 'Ngày' },
                  { val: '14', label: 'Giờ' },
                  { val: '36', label: 'Phút' },
                  { val: '52', label: 'Giây' },
                ].map((t, i) => (
                  <div key={i} className="bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 min-w-[54px]">
                    <p className="font-serif text-xl font-bold">{t.val}</p>
                    <p className="text-[10px] opacity-85">{t.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Events & Gift Box */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="text-center">
                <h4 className="font-serif text-xl font-bold text-rose-dark">Sự Kiện Cưới</h4>
              </div>

              <div className={`grid gap-3 ${viewMode === 'desktop' ? 'grid-cols-3' : 'grid-cols-1'}`}>
                {sampleCouple.events.map((ev, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl border border-rose-border text-center space-y-1.5 shadow-sm">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-surface" style={{ color: primaryColor }}>
                      {ev.title}
                    </span>
                    <p className="text-xs font-bold text-rose-dark flex items-center justify-center gap-1">
                      <Calendar className="w-3 h-3" style={{ color: primaryColor }} />
                      {ev.time} • {ev.date}
                    </p>
                    <p className="text-[11px] font-semibold text-rose-dark">{ev.location}</p>
                    <p className="text-[10px] text-rose-muted line-clamp-2">{ev.address}</p>
                    <span className="inline-flex items-center text-[10px] font-semibold pt-1" style={{ color: primaryColor }}>
                      <MapPin className="w-3 h-3 mr-0.5" />
                      Chỉ đường Google Maps
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Strip: RSVP + QR + Guestbook */}
              <div className="bg-white p-5 rounded-2xl border border-rose-border text-center space-y-3">
                <div className="flex flex-wrap justify-center gap-2">
                  <span
                    className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Send className="w-3.5 h-3.5 mr-1.5" />
                    Xác nhận tham dự (RSVP)
                  </span>
                  <span className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-rose-surface text-rose-dark border border-rose-border">
                    <QrCode className="w-3.5 h-3.5 mr-1.5" style={{ color: primaryColor }} />
                    Hộp mừng cưới QR
                  </span>
                </div>
                <p className="text-[11px] text-rose-muted">
                  Đây là giao diện xem trước mẫu <strong>{template.code}</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
