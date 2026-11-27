import React, { useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import {
  Disc3,
  VolumeX,
  Copy,
  CheckCircle2,
  Heart,
  Gift,
  MessageSquareHeart,
  CalendarCheck,
  ArrowLeft,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SEED_COUPLES } from '../lib/seedData';
import { Wedding } from '../types/database';
import { getWeddingBySlug } from '../lib/weddingService';
import { InvitationGate } from '../components/common/InvitationGate';
import { GlobalEffectsLayer } from '../components/common/GlobalEffectsLayer';
import { RsvpModal } from '../components/wedding/RsvpModal';
import { WeddingThemeRenderer } from '../wedding-themes/themeConfig';

const DEFAULT_MUSIC_URL =
  'https://assets.mixkit.co/music/preview/mixkit-romantic-wedding-kiss-640.mp3';

export const PublicWeddingPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to') || 'Quý Khách';
  const templateOverride = searchParams.get('template');

  const [wedding, setWedding] = useState<Wedding>(() => {
    const found = SEED_COUPLES.find((c) => c.slug === slug) || SEED_COUPLES[0];
    return templateOverride ? { ...found, template_code: templateOverride } : found;
  });

  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(
    () => wedding.gate_config?.enabled === false
  );
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [hasCopiedLink, setHasCopiedLink] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let active = true;
    window.scrollTo(0, 0);

    const fetchWedding = async () => {
      if (slug) {
        const found = await getWeddingBySlug(slug);
        if (found && active) {
          const next = templateOverride
            ? { ...found, template_code: templateOverride }
            : found;
          setWedding(next);
          if (next.gate_config?.enabled === false) {
            setIsEnvelopeOpen(true);
          }
          return;
        }
      }

      const fallback = SEED_COUPLES[0];
      if (active) {
        setWedding(
          templateOverride ? { ...fallback, template_code: templateOverride } : fallback
        );
      }
    };

    fetchWedding();
    return () => {
      active = false;
    };
  }, [slug, templateOverride]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingMusic) {
      audio.pause();
      setIsPlayingMusic(false);
    } else {
      try {
        await audio.play();
        setIsPlayingMusic(true);
      } catch {
        setIsPlayingMusic(false);
      }
    }
  };

  const handleOpenEnvelope = async () => {
    setIsEnvelopeOpen(true);

    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E11D48', '#FBCFE8', '#F59E0B', '#FFFFFF'],
    });

    if (wedding.settings?.background_music !== false && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlayingMusic(true);
      } catch {
        setIsPlayingMusic(false);
      }
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setHasCopiedLink(true);
    setTimeout(() => setHasCopiedLink(false), 2200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const defaultAccent =
    wedding.template_code === 'VIP-03' || wedding.template_code === 'FREE-03'
      ? '#9D174D'
      : wedding.template_code === 'VIP-02' || wedding.template_code === 'FREE-04'
      ? '#BE185D'
      : '#E11D48';

  const accentColor = wedding.settings?.primary_color || defaultAccent;
  const coupleTitle = `${wedding.groom_name} & ${wedding.bride_name}`;
  const activeEffect =
    wedding.settings?.global_effect ||
    (wedding.settings?.petal_effect === false ? 'none' : 'petals');

  return (
    <div className="min-h-screen bg-rose-bg text-rose-dark selection:bg-rose-cherry selection:text-rose-primary relative pb-20 md:pb-0">
      {/* Global Falling Effect customized by user */}
      <GlobalEffectsLayer effect={activeEffect} />

      {/* Hidden Audio Player */}
      <audio
        ref={audioRef}
        src={wedding.music_url || DEFAULT_MUSIC_URL}
        loop
        preload="metadata"
      />

      {/* Màn hình Mở Thiệp (Invitation Gate) */}
      {!isEnvelopeOpen && wedding.gate_config?.enabled !== false && (
        <InvitationGate
          groomName={wedding.groom_name}
          brideName={wedding.bride_name}
          weddingDate={wedding.wedding_date}
          defaultCoverUrl={wedding.cover_image_url}
          guestName={guestName}
          gateConfig={wedding.gate_config}
          defaultAccentColor={accentColor}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Top Sticky Platform Strip */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-rose-border px-4 py-2.5 flex items-center justify-between text-xs shadow-sm">
        <Link
          to="/"
          className="inline-flex items-center text-rose-muted hover:text-rose-primary font-medium transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
          <span className="hidden sm:inline">Về trang chủ RoséWedding</span>
          <span className="sm:hidden">Trang chủ</span>
        </Link>

        <span className="font-serif font-bold text-sm text-rose-dark truncate max-w-[160px] sm:max-w-none">
          {coupleTitle}
        </span>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setIsRsvpOpen(true)}
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-white shadow-sm transition-transform hover:scale-105"
            style={{ backgroundColor: accentColor }}
          >
            <CalendarCheck className="w-3.5 h-3.5 mr-1" />
            Xác nhận tham dự
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center text-rose-primary bg-rose-surface px-3 py-1.5 rounded-full border border-rose-cherry hover:bg-rose-cherry/40 transition-colors font-medium"
          >
            {hasCopiedLink ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                <span>Đã sao chép</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1" />
                <span className="hidden sm:inline">Sao chép link mời</span>
                <span className="sm:hidden">Copy link</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Wedding Invitation Content */}
      <main>
        <WeddingThemeRenderer
          wedding={wedding}
          guestName={guestName}
          onOpenRsvp={() => setIsRsvpOpen(true)}
          onScrollToGift={() => scrollToSection('mung-cuoi')}
        />
      </main>

      {/* Wedding Page Footer */}
      <footer className="bg-white border-t border-rose-border py-10 px-4 text-center space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <Heart className="w-4 h-4 fill-current" style={{ color: accentColor }} />
          <span className="font-serif text-lg font-bold text-rose-dark">
            {coupleTitle}
          </span>
          <Heart className="w-4 h-4 fill-current" style={{ color: accentColor }} />
        </div>
        <p className="text-xs text-rose-muted">
          Cảm ơn bạn đã dành thời gian chung vui cùng gia đình chúng mình!
        </p>
        <p className="text-[11px] text-rose-muted/80 pt-2">
          Thiệp cưới được tạo miễn phí trên{' '}
          <Link to="/" className="font-semibold hover:underline" style={{ color: accentColor }}>
            RoséWedding
          </Link>
        </p>
      </footer>

      {/* Floating Music Player */}
      <button
        type="button"
        onClick={toggleMusic}
        className={`fixed bottom-20 md:bottom-6 left-5 z-40 flex items-center space-x-2 px-3 py-2.5 rounded-full bg-white/95 backdrop-blur-md shadow-xl border border-rose-border transition-all hover:scale-105 ${
          isPlayingMusic ? 'pr-4' : ''
        }`}
        aria-label={isPlayingMusic ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        title={isPlayingMusic ? 'Nhấn để tắt nhạc nền' : 'Nhấn để bật nhạc nền'}
      >
        {isPlayingMusic ? (
          <>
            <Disc3
              className="w-6 h-6 animate-spin"
              style={{ color: accentColor, animationDuration: '4s' }}
            />
            <span className="text-[11px] font-semibold text-rose-dark hidden sm:inline">
              Đang phát nhạc cưới
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5 text-rose-muted" />
            <span className="text-[11px] font-medium text-rose-muted hidden sm:inline">
              Bật nhạc
            </span>
          </>
        )}
      </button>

      {/* Mobile Bottom Quick Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-rose-border px-3 py-2 grid grid-cols-3 gap-2 shadow-lg">
        <button
          type="button"
          onClick={() => scrollToSection('so-luu-but')}
          className="flex flex-col items-center justify-center py-1 text-[10px] font-semibold text-rose-dark hover:text-rose-primary"
        >
          <MessageSquareHeart className="w-4 h-4 mb-0.5" style={{ color: accentColor }} />
          Gửi lời chúc
        </button>

        <button
          type="button"
          onClick={() => setIsRsvpOpen(true)}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold text-white shadow-sm"
          style={{ backgroundColor: accentColor }}
        >
          <CalendarCheck className="w-4 h-4 mb-0.5" />
          Tham dự (RSVP)
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('mung-cuoi')}
          className="flex flex-col items-center justify-center py-1 text-[10px] font-semibold text-rose-dark hover:text-rose-primary"
        >
          <Gift className="w-4 h-4 mb-0.5" style={{ color: accentColor }} />
          Mừng cưới QR
        </button>
      </div>

      {/* Modal Xác nhận tham dự (RSVP) */}
      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        weddingId={wedding.id}
        coupleTitle={coupleTitle}
        initialGuestName={guestName}
        accentColor={accentColor}
      />
    </div>
  );
};
