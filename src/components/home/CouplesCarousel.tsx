import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Eye, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { SEED_COUPLES } from '../../lib/seedData';

export const CouplesCarousel: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 360;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const formatWeddingDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  return (
    <section className="bg-rose-surface/50 py-16 border-y border-rose-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase">
              <Heart className="w-3.5 h-3.5 mr-1.5 fill-rose-primary" />
              Cặp đôi đã tạo
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark mt-1">
              Cảm hứng từ các cặp đôi hạnh phúc
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Left / Right Nav Buttons */}
            <div className="hidden sm:flex items-center space-x-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                className="w-10 h-10 rounded-full bg-white border border-rose-border text-rose-dark hover:text-rose-primary hover:border-rose-primary flex items-center justify-center shadow-sm transition-colors"
                aria-label="Cuộn sang trái"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                className="w-10 h-10 rounded-full bg-white border border-rose-border text-rose-dark hover:text-rose-primary hover:border-rose-primary flex items-center justify-center shadow-sm transition-colors"
                aria-label="Cuộn sang phải"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <Link
              to="/cap-doi-da-tao"
              className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-rose-primary bg-white border border-rose-border hover:bg-rose-primary hover:text-white transition-all shadow-sm"
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>

        {/* Horizontal Scrollable List */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4"
        >
          {SEED_COUPLES.map((couple) => (
            <div
              key={couple.id}
              className="flex-shrink-0 w-[290px] sm:w-[320px] snap-start bg-white rounded-2xl overflow-hidden border border-rose-border shadow-romantic hover:shadow-romantic-lg transition-all duration-300 group flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-rose-surface">
                <img
                  src={couple.cover_image_url}
                  alt={`${couple.groom_name} & ${couple.bride_name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-semibold text-rose-primary shadow">
                  {couple.template_code}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-rose-dark group-hover:text-rose-primary transition-colors">
                    {couple.groom_name} & {couple.bride_name}
                  </h3>
                  <p className="text-xs text-rose-muted mt-1.5 flex items-center font-medium">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
                    Save the Date: {formatWeddingDate(couple.wedding_date)}
                  </p>
                  {couple.opening_message && (
                    <p className="text-xs text-rose-muted/85 mt-2.5 line-clamp-2 italic">
                      "{couple.opening_message}"
                    </p>
                  )}
                </div>

                <div className="pt-4 mt-4 border-t border-rose-border flex items-center justify-between">
                  <span className="text-xs text-rose-muted">
                    {couple.view_count.toLocaleString('vi-VN')} lượt xem
                  </span>
                  <Link
                    to={`/thiep/${couple.slug}`}
                    className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-rose-surface text-rose-primary hover:bg-rose-primary hover:text-white transition-all shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5 mr-1.5" />
                    Xem thiệp
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
