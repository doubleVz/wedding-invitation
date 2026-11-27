import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { SEED_TEMPLATES } from '../../lib/seedData';
import { Template } from '../../types/database';
import { TemplateCard } from '../templates/TemplateCard';

interface TrendingCarouselProps {
  onPreview: (template: Template) => void;
  onCreate: (template: Template) => void;
}

export const TrendingCarousel: React.FC<TrendingCarouselProps> = ({
  onPreview,
  onCreate,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Put trending templates first so 8 curated styles are showcased horizontally
  const sortedTemplates = [...SEED_TEMPLATES].sort((a, b) => {
    if (a.is_trending && !b.is_trending) return -1;
    if (!a.is_trending && b.is_trending) return 1;
    return 0;
  });

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 340;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Thiết kế được yêu thích nhất
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark mt-1">
            Top Giao Diện Thiệp Cưới Thịnh Hành 2026
          </h2>
        </div>

        <div className="flex items-center gap-3">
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
            to="/kho-giao-dien"
            className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-rose-primary bg-rose-surface border border-rose-border hover:bg-rose-primary hover:text-white transition-all shadow-sm"
          >
            Xem tất cả
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>
      </div>

      {/* Horizontal Carousel of TemplateCards */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-4"
      >
        {sortedTemplates.map((template) => (
          <div key={template.id} className="flex-shrink-0 w-[285px] sm:w-[300px] snap-start">
            <TemplateCard
              template={template}
              onPreview={onPreview}
              onCreate={onCreate}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
