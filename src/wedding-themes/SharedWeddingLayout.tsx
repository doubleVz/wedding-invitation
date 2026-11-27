import React from 'react';
import {
  MapPin,
  Calendar,
  CheckCircle2,
  Gift,
  Heart,
  Clock,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { WeddingThemeProps } from './themeConfig';
import { CountdownCalendar } from '../components/wedding/CountdownCalendar';
import { LoveStoryTimeline } from '../components/wedding/LoveStoryTimeline';
import { GalleryLightbox } from '../components/wedding/GalleryLightbox';
import { GuestbookSection } from '../components/wedding/GuestbookSection';
import { GiftBoxSection } from '../components/wedding/GiftBoxSection';
import { getFontCssFamily, getTextSizeScale } from '../lib/vietnameseFonts';
import { CustomBlock } from '../types/database';

export interface SharedThemePalette {
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  subtitleLabel: string;
}

export const SharedWeddingLayout: React.FC<
  WeddingThemeProps & { palette: SharedThemePalette }
> = ({ wedding, guestName, onOpenRsvp, onScrollToGift, palette }) => {
  const accentColor = wedding.settings?.primary_color || palette.accentColor;
  const { bgColor, surfaceColor, subtitleLabel } = palette;
  const formattedDate = wedding.wedding_date.split('-').reverse().join(' . ');

  const settings = wedding.settings;
  const textStyles = settings?.text_styles || {};
  const vis = settings?.fixed_blocks_visibility || {
    basic_info: true,
    love_story: true,
    events: true,
    gallery_video: true,
    gift_qr: true,
  };

  const coupleFont = getFontCssFamily(
    settings?.couple_name_font || 'Dancing Script',
    'serif'
  );
  const headingFont = getFontCssFamily(
    settings?.heading_font || 'Playfair Display',
    'serif'
  );
  const bodyFont = getFontCssFamily(
    settings?.body_font || 'Be Vietnam Pro',
    'sans-serif'
  );

  const getStyleProps = (
    key: string,
    defaultFont: string,
    defaultColor?: string
  ): React.CSSProperties => {
    const cfg = textStyles[key];
    return {
      fontFamily: getFontCssFamily(cfg?.font || defaultFont),
      color: cfg?.color || defaultColor,
      fontSize: cfg?.size
        ? `${getTextSizeScale(cfg.size)}em`
        : undefined,
    };
  };

  const scrollAnimClass =
    settings?.scroll_animation === 'zoom-in'
      ? 'animate-in zoom-in-95 duration-500'
      : settings?.scroll_animation === 'fade-up'
      ? 'animate-in fade-in slide-in-from-bottom-4 duration-500'
      : '';

  const defaultGallery = [
    wedding.cover_image_url,
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
  ];

  const galleryImages =
    wedding.gallery_images && wedding.gallery_images.length >= 1
      ? wedding.gallery_images
      : defaultGallery;

  const getMapUrl = (address: string, explicitUrl?: string) => {
    if (explicitUrl && explicitUrl !== 'https://maps.google.com') {
      return explicitUrl;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  };

  const renderCustomBlock = (block: CustomBlock) => {
    const hFont = getFontCssFamily(
      block.heading_font || settings?.heading_font || 'Playfair Display',
      'serif'
    );
    const cFont = getFontCssFamily(
      block.content_font || settings?.body_font || 'Be Vietnam Pro',
      'sans-serif'
    );

    return (
      <section
        key={block.id}
        id={`section-custom-${block.id}`}
        className={`max-w-4xl mx-auto px-4 py-14 ${scrollAnimClass}`}
      >
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose-border shadow-romantic text-center space-y-5">
          <span
            className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-rose-surface border border-rose-border"
            style={{ color: accentColor }}
          >
            {block.type === 'dresscode' ? (
              <Shirt className="w-3.5 h-3.5 mr-1.5" />
            ) : block.type === 'timeline' ? (
              <Clock className="w-3.5 h-3.5 mr-1.5" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            )}
            {block.menu_title}
          </span>

          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{
              fontFamily: hFont,
              color: block.heading_color || '#3F2E36',
              fontSize: block.heading_size
                ? `${getTextSizeScale(block.heading_size) * 1.9}rem`
                : undefined,
            }}
          >
            {block.heading}
          </h2>

          <p
            className="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed whitespace-pre-line"
            style={{
              fontFamily: cFont,
              color: block.content_color || '#7A5C68',
              fontSize: block.content_size
                ? `${getTextSizeScale(block.content_size) * 0.95}rem`
                : undefined,
            }}
          >
            {block.content}
          </p>

          {/* Dresscode Color Swatches */}
          {block.type === 'dresscode' && block.extra_items && (
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              {block.extra_items.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <span
                    className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                    style={{ backgroundColor: item.color || '#FBCFE8' }}
                  />
                  <span className="text-xs font-medium text-rose-dark">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Timeline Schedule Items */}
          {block.type === 'timeline' && block.extra_items && (
            <div className="max-w-md mx-auto space-y-2.5 text-left pt-2">
              {block.extra_items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3 rounded-2xl bg-rose-bg border border-rose-border"
                >
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white shrink-0"
                    style={{ backgroundColor: accentColor }}
                  >
                    {item.time || '18:00'}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-medium text-rose-dark"
                    style={{ fontFamily: cFont }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {block.image_url && (
            <div className="pt-2">
              <img
                src={block.image_url}
                alt={block.heading}
                className="max-h-80 mx-auto rounded-2xl object-cover border border-rose-border shadow-sm"
                loading="lazy"
              />
            </div>
          )}
        </div>
      </section>
    );
  };

  return (
    <div style={{ backgroundColor: bgColor, fontFamily: bodyFont }}>
      {/* Hero Section & Lời mời cá nhân hóa */}
      <section className="relative h-[86vh] min-h-[560px] flex items-center justify-center text-center overflow-hidden">
        <img
          src={wedding.cover_image_url}
          alt={`${wedding.groom_name} & ${wedding.bride_name}`}
          className="absolute inset-0 w-full h-full object-cover brightness-[0.72]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/45" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-5 text-white">
          <div className="inline-block bg-white/15 backdrop-blur-md border border-white/40 px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide shadow-lg">
            Trân trọng kính mời:{' '}
            <span className="font-bold text-pink-200 underline decoration-pink-300/60 underline-offset-4">
              {guestName}
            </span>
          </div>

          <p
            className="tracking-[0.25em] text-xs sm:text-sm uppercase text-pink-100"
            style={{ fontFamily: headingFont }}
          >
            {subtitleLabel}
          </p>

          <h1
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight"
            style={{ fontFamily: coupleFont }}
          >
            {wedding.groom_name}{' '}
            <span className="text-pink-300 font-normal">&amp;</span>{' '}
            {wedding.bride_name}
          </h1>

          <p className="text-sm sm:text-lg text-pink-50 font-medium tracking-wider">
            {formattedDate}
          </p>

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

            {vis.gift_qr !== false && wedding.settings?.show_gift_box !== false && (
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

      {/* Khối 1: Thông tin cơ bản (Cặp đôi & Đếm ngược) */}
      {vis.basic_info !== false && (
        <div id="section-basic_info" className={scrollAnimClass}>
          <section id="thiep-moi" className="max-w-5xl mx-auto px-4 py-16 space-y-10">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span
                className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full border border-rose-border"
                style={{ backgroundColor: surfaceColor, color: accentColor }}
              >
                <Heart className="w-3.5 h-3.5 mr-1.5 fill-current" />
                Cặp đôi hạnh phúc
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold text-rose-dark"
                style={{ fontFamily: headingFont }}
              >
                Chú Rể &amp; Cô Dâu
              </h2>
              {wedding.opening_message && (
                <p
                  className="text-xs sm:text-sm text-rose-muted italic leading-relaxed"
                  style={getStyleProps('opening_message', settings?.body_font || 'Lora')}
                >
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
                  <h3
                    className="text-2xl font-bold text-rose-dark mt-1"
                    style={getStyleProps(
                      'groom_fullname',
                      settings?.heading_font || 'Playfair Display'
                    )}
                  >
                    {wedding.groom_info?.full_name || wedding.groom_name}
                  </h3>
                  {(wedding.groom_info?.father || wedding.groom_info?.mother) && (
                    <p
                      className="text-xs text-rose-muted mt-1.5"
                      style={getStyleProps(
                        'parents_font',
                        settings?.body_font || 'Be Vietnam Pro'
                      )}
                    >
                      Con ông: <strong>{wedding.groom_info.father}</strong> &amp; Bà:{' '}
                      <strong>{wedding.groom_info.mother}</strong>
                    </p>
                  )}
                </div>
                <p
                  className="text-xs sm:text-sm text-rose-muted italic leading-relaxed"
                  style={getStyleProps(
                    'groom_bio',
                    settings?.body_font || 'Be Vietnam Pro'
                  )}
                >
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
                  <h3
                    className="text-2xl font-bold text-rose-dark mt-1"
                    style={getStyleProps(
                      'bride_fullname',
                      settings?.heading_font || 'Playfair Display'
                    )}
                  >
                    {wedding.bride_info?.full_name || wedding.bride_name}
                  </h3>
                  {(wedding.bride_info?.father || wedding.bride_info?.mother) && (
                    <p
                      className="text-xs text-rose-muted mt-1.5"
                      style={getStyleProps(
                        'parents_font',
                        settings?.body_font || 'Be Vietnam Pro'
                      )}
                    >
                      Con ông: <strong>{wedding.bride_info.father}</strong> &amp; Bà:{' '}
                      <strong>{wedding.bride_info.mother}</strong>
                    </p>
                  )}
                </div>
                <p
                  className="text-xs sm:text-sm text-rose-muted italic leading-relaxed"
                  style={getStyleProps(
                    'bride_bio',
                    settings?.body_font || 'Be Vietnam Pro'
                  )}
                >
                  "
                  {wedding.bride_info?.bio ||
                    'Cô gái dịu dàng yêu thích những điều ngọt ngào và bình yên bên gia đình nhỏ.'}
                  "
                </p>
              </div>
            </div>
          </section>

          <CountdownCalendar
            weddingDate={wedding.wedding_date}
            accentColor={accentColor}
            surfaceColor={surfaceColor}
          />
        </div>
      )}

      {/* Khối 2: Câu chuyện tình yêu */}
      {vis.love_story !== false && (
        <div id="section-love_story" className={scrollAnimClass}>
          <LoveStoryTimeline
            stories={wedding.love_stories}
            weddingDate={wedding.wedding_date}
            accentColor={accentColor}
            headingFont={headingFont}
          />
        </div>
      )}

      {/* Khối 3: Sự kiện cưới */}
      {vis.events !== false && (
        <section
          id="section-events"
          className={`py-16 px-4 border-y border-rose-border ${scrollAnimClass}`}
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
              <h2
                className="text-3xl sm:text-4xl font-bold text-rose-dark"
                style={{ fontFamily: headingFont }}
              >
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
                  key={event.id || idx}
                  className="bg-white p-6 rounded-3xl border border-rose-border shadow-romantic flex flex-col justify-between text-center space-y-4"
                >
                  <div className="space-y-2.5">
                    <span
                      className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-rose-surface border border-rose-cherry"
                      style={{
                        color: accentColor,
                        fontFamily: getFontCssFamily(
                          event.title_font || settings?.heading_font || 'Playfair Display'
                        ),
                      }}
                    >
                      {event.title}
                    </span>
                    <p
                      className="text-xl font-bold text-rose-dark"
                      style={{ fontFamily: headingFont }}
                    >
                      {event.time} • {event.date.split('-').reverse().join('/')}
                    </p>
                    <div
                      className="text-xs text-rose-muted space-y-1 pt-1"
                      style={{
                        fontFamily: getFontCssFamily(
                          event.body_font || settings?.body_font || 'Be Vietnam Pro'
                        ),
                      }}
                    >
                      <p className="font-bold text-rose-dark text-sm">
                        {event.location}
                      </p>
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
                      <MapPin
                        className="w-3.5 h-3.5 mr-1.5"
                        style={{ color: accentColor }}
                      />
                      Xem bản đồ
                    </a>

                    {event.show_rsvp !== false && (
                      <button
                        type="button"
                        onClick={onOpenRsvp}
                        className="inline-flex items-center justify-center py-2 px-4 rounded-full text-xs font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
                        style={{ backgroundColor: accentColor }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                        Xác nhận tham dự
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Khối 4: Album Hình Cưới & Video */}
      {vis.gallery_video !== false && (
        <div id="section-gallery_video" className={scrollAnimClass}>
          <GalleryLightbox
            images={galleryImages}
            youtubeUrl={wedding.youtube_url}
            accentColor={accentColor}
          />
        </div>
      )}

      {/* Các Khối Tùy Chọn Động */}
      {(wedding.custom_blocks || []).map(renderCustomBlock)}

      {/* Sổ Lưu Bút */}
      {wedding.settings?.show_guestbook !== false && (
        <GuestbookSection
          weddingId={wedding.id}
          initialGuestName={guestName}
          accentColor={accentColor}
          surfaceColor={surfaceColor}
        />
      )}

      {/* Khối 5: Hộp Mừng Cưới QR */}
      {vis.gift_qr !== false && wedding.settings?.show_gift_box !== false && (
        <div id="section-gift_qr" className={scrollAnimClass}>
          <GiftBoxSection
            bankInfo={wedding.bank_info}
            groomName={wedding.groom_info?.full_name || wedding.groom_name}
            brideName={wedding.bride_info?.full_name || wedding.bride_name}
            accentColor={accentColor}
            thankYouFont={getFontCssFamily(
              textStyles.gift_thank_note?.font ||
                settings?.body_font ||
                'Be Vietnam Pro'
            )}
            accountNameFont={getFontCssFamily(
              textStyles.bank_account_font?.font ||
                settings?.heading_font ||
                'Playfair Display'
            )}
          />
        </div>
      )}
    </div>
  );
};
