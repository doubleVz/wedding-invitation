import React from 'react';
import { MapPin, Calendar, CheckCircle2, Gift, Heart } from 'lucide-react';
import { WeddingThemeProps } from './themeConfig';
import { CountdownCalendar } from '../components/wedding/CountdownCalendar';
import { LoveStoryTimeline } from '../components/wedding/LoveStoryTimeline';
import { GalleryLightbox } from '../components/wedding/GalleryLightbox';
import { GuestbookSection } from '../components/wedding/GuestbookSection';
import { GiftBoxSection } from '../components/wedding/GiftBoxSection';

export interface SharedThemePalette {
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  subtitleLabel: string;
  heroFrameClass?: string;
}

export const SharedWeddingLayout: React.FC<
  WeddingThemeProps & { palette: SharedThemePalette }
> = ({ wedding, guestName, onOpenRsvp, onScrollToGift, palette }) => {
  const { accentColor, bgColor, surfaceColor, subtitleLabel } = palette;
  const formattedDate = wedding.wedding_date.split('-').reverse().join(' . ');

  const defaultGallery = [
    wedding.cover_image_url,
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
  ];

  const galleryImages =
    wedding.gallery_images && wedding.gallery_images.length >= 3
      ? wedding.gallery_images
      : defaultGallery;

  const getMapUrl = (address: string, explicitUrl?: string) => {
    if (explicitUrl && explicitUrl !== 'https://maps.google.com') {
      return explicitUrl;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  return (
    <div style={{ backgroundColor: bgColor }}>
      {/* Khối 2: Hero Section & Lời mời cá nhân hóa */}
      <section className="relative h-[88vh] min-h-[580px] flex items-center justify-center text-center overflow-hidden">
        <img
          src={wedding.cover_image_url}
          alt={`${wedding.groom_name} & ${wedding.bride_name}`}
          className="absolute inset-0 w-full h-full object-cover brightness-[0.72]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/45" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-5 text-white">
          {/* Personalized Guest Frame */}
          <div className="inline-block bg-white/15 backdrop-blur-md border border-white/40 px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide shadow-lg">
            Trân trọng kính mời:{' '}
            <span className="font-bold text-pink-200 underline decoration-pink-300/60 underline-offset-4">
              {guestName}
            </span>
          </div>

          <p className="font-serif tracking-[0.25em] text-xs sm:text-sm uppercase text-pink-100">
            {subtitleLabel}
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight">
            {wedding.groom_name}{' '}
            <span className="text-pink-300 font-normal">&amp;</span>{' '}
            {wedding.bride_name}
          </h1>

          <p className="text-sm sm:text-lg text-pink-50 font-medium tracking-wider">
            {formattedDate}
          </p>

          {/* Hero Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenRsvp}
              className="inline-flex items-center px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white shadow-lg hover:scale-105 transition-transform"
              style={{ backgroundColor: accentColor }}
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              Xác nhận tham dự
            </button>

            {wedding.settings?.show_gift_box !== false && (
              <button
                type="button"
                onClick={onScrollToGift}
                className="inline-flex items-center px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-rose-dark hover:bg-rose-surface shadow-lg hover:scale-105 transition-transform"
              >
                <Gift className="w-4 h-4 mr-1.5" style={{ color: accentColor }} />
                Mừng cưới
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Khối 3: Giới thiệu Cặp đôi */}
      <section id="thiep-moi" className="max-w-5xl mx-auto px-4 py-16 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span
            className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border border-rose-border"
            style={{ backgroundColor: surfaceColor, color: accentColor }}
          >
            <Heart className="w-3.5 h-3.5 mr-1.5 fill-current" />
            Cặp đôi hạnh phúc
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
            Chú Rể &amp; Cô Dâu
          </h2>
          {wedding.opening_message && (
            <p className="text-xs sm:text-sm text-rose-muted italic leading-relaxed">
              "{wedding.opening_message}"
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Chú rể */}
          <div className="bg-white p-7 rounded-3xl border border-rose-border shadow-romantic text-center space-y-4">
            <div className="w-36 h-36 rounded-full mx-auto overflow-hidden border-4 border-rose-surface shadow-md">
              <img
                src={wedding.groom_info?.avatar_url || wedding.cover_image_url}
                alt="Chú rể"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                Chú rể
              </span>
              <h3 className="font-serif text-2xl font-bold text-rose-dark mt-1">
                {wedding.groom_info?.full_name || wedding.groom_name}
              </h3>
              {(wedding.groom_info?.father || wedding.groom_info?.mother) && (
                <p className="text-xs text-rose-muted mt-1.5">
                  Con ông: <strong>{wedding.groom_info.father}</strong> &amp; Bà:{' '}
                  <strong>{wedding.groom_info.mother}</strong>
                </p>
              )}
            </div>
            <p className="text-xs sm:text-sm text-rose-muted italic leading-relaxed">
              "
              {wedding.groom_info?.bio ||
                'Chàng trai luôn tin vào chữ duyên và sẽ là điểm tựa vững chắc trọn đời.'}
              "
            </p>
          </div>

          {/* Cô dâu */}
          <div className="bg-white p-7 rounded-3xl border border-rose-border shadow-romantic text-center space-y-4">
            <div className="w-36 h-36 rounded-full mx-auto overflow-hidden border-4 border-rose-surface shadow-md">
              <img
                src={wedding.bride_info?.avatar_url || wedding.cover_image_url}
                alt="Cô dâu"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                Cô dâu
              </span>
              <h3 className="font-serif text-2xl font-bold text-rose-dark mt-1">
                {wedding.bride_info?.full_name || wedding.bride_name}
              </h3>
              {(wedding.bride_info?.father || wedding.bride_info?.mother) && (
                <p className="text-xs text-rose-muted mt-1.5">
                  Con ông: <strong>{wedding.bride_info.father}</strong> &amp; Bà:{' '}
                  <strong>{wedding.bride_info.mother}</strong>
                </p>
              )}
            </div>
            <p className="text-xs sm:text-sm text-rose-muted italic leading-relaxed">
              "
              {wedding.bride_info?.bio ||
                'Cô gái dịu dàng yêu thích những điều ngọt ngào và bình yên bên gia đình nhỏ.'}
              "
            </p>
          </div>
        </div>
      </section>

      {/* Khối 4: Đếm ngược & Lịch tháng */}
      <CountdownCalendar
        weddingDate={wedding.wedding_date}
        accentColor={accentColor}
        surfaceColor={surfaceColor}
      />

      {/* Khối 5: Câu chuyện tình yêu */}
      <LoveStoryTimeline
        stories={wedding.love_stories}
        weddingDate={wedding.wedding_date}
        accentColor={accentColor}
      />

      {/* Khối 6: Sự kiện cưới + Google Maps + RSVP */}
      <section
        className="py-16 px-4 border-y border-rose-border"
        style={{ backgroundColor: surfaceColor }}
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span
              className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-white border border-rose-border"
              style={{ color: accentColor }}
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Thời gian &amp; Địa điểm
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
              Sự Kiện Cưới Trọng Đại
            </h2>
          </div>

          <div
            className={`grid gap-6 ${
              wedding.events.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : wedding.events.length === 2
                ? 'grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {wedding.events.map((event, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-rose-border shadow-romantic flex flex-col justify-between text-center space-y-4"
              >
                <div className="space-y-2.5">
                  <span
                    className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-rose-surface border border-rose-cherry"
                    style={{ color: accentColor }}
                  >
                    {event.title}
                  </span>
                  <p className="font-serif text-xl font-bold text-rose-dark">
                    {event.time} • {event.date.split('-').reverse().join('/')}
                  </p>
                  <div className="text-xs text-rose-muted space-y-1 pt-1">
                    <p className="font-bold text-rose-dark text-sm">{event.location}</p>
                    <p className="leading-relaxed">{event.address}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-rose-border flex flex-col gap-2">
                  <a
                    href={getMapUrl(event.address, event.map_url)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center py-2 px-4 rounded-full text-xs font-semibold bg-rose-surface text-rose-dark hover:bg-rose-cherry/40 border border-rose-border transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 mr-1.5" style={{ color: accentColor }} />
                    Xem bản đồ
                  </a>

                  <button
                    type="button"
                    onClick={onOpenRsvp}
                    className="inline-flex items-center justify-center py-2 px-4 rounded-full text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: accentColor }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                    Xác nhận tham dự
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Khối 7: Album Hình Cưới & Lightbox */}
      <GalleryLightbox
        images={galleryImages}
        youtubeUrl={wedding.youtube_url}
        accentColor={accentColor}
      />

      {/* Khối 8: Sổ Lưu Bút */}
      {wedding.settings?.show_guestbook !== false && (
        <GuestbookSection
          weddingId={wedding.id}
          initialGuestName={guestName}
          accentColor={accentColor}
          surfaceColor={surfaceColor}
        />
      )}

      {/* Khối 9: Hộp Mừng Cưới QR */}
      {wedding.settings?.show_gift_box !== false && (
        <GiftBoxSection
          bankInfo={wedding.bank_info}
          groomName={wedding.groom_info?.full_name || wedding.groom_name}
          brideName={wedding.bride_info?.full_name || wedding.bride_name}
          accentColor={accentColor}
        />
      )}
    </div>
  );
};
