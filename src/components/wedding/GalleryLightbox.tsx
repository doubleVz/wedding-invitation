import React, { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Images, Play } from 'lucide-react';

interface GalleryLightboxProps {
  images: string[];
  youtubeUrl?: string;
  accentColor?: string;
}

function getYoutubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  images,
  youtubeUrl,
  accentColor = '#E11D48',
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const embedUrl = getYoutubeEmbedUrl(youtubeUrl);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  }, [selectedIndex, images.length]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  }, [selectedIndex, images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 space-y-10">
      <div className="text-center space-y-2">
        <span
          className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-rose-surface border border-rose-border"
          style={{ color: accentColor }}
        >
          <Images className="w-3.5 h-3.5 mr-1.5" />
          Khoảnh khắc ngọt ngào
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Album Hình Cưới
        </h2>
        <p className="text-xs sm:text-sm text-rose-muted">
          Bấm vào từng bức ảnh để xem ở chế độ phóng to sắc nét
        </p>
      </div>

      {/* Optional YouTube Wedding Video */}
      {embedUrl && (
        <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden border border-rose-border shadow-romantic-lg bg-black aspect-video relative">
          <div className="absolute top-3 left-3 z-10 inline-flex items-center px-3 py-1 rounded-full bg-black/60 text-white text-xs font-medium pointer-events-none">
            <Play className="w-3 h-3 mr-1.5 fill-white" />
            Video Kỷ Niệm Cưới
          </div>
          <iframe
            src={embedUrl}
            title="Wedding Highlight Video"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      {/* Photo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {images.map((imgUrl, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-rose-surface border border-rose-border shadow-sm hover:shadow-romantic-lg transition-all duration-300 focus:outline-none"
          >
            <img
              src={imgUrl}
              alt={`Ảnh cưới ${idx + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
              <div className="w-11 h-11 rounded-full bg-white/90 text-rose-dark flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-lg">
                <ZoomIn className="w-5 h-5" style={{ color: accentColor }} />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
            aria-label="Đóng Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Counter */}
          <div className="absolute top-5 left-5 z-20 text-xs font-semibold text-white/90 bg-white/15 px-3 py-1 rounded-full">
            {selectedIndex + 1} / {images.length}
          </div>

          {/* Prev Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Active Image */}
          <img
            src={images[selectedIndex]}
            alt={`Phóng to ảnh cưới ${selectedIndex + 1}`}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Next Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
};
