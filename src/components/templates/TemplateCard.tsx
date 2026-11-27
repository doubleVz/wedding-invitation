import React from 'react';
import { Crown, Heart, Eye, Sparkles, Check } from 'lucide-react';
import { Template } from '../../types/database';

interface TemplateCardProps {
  template: Template;
  onPreview: (template: Template) => void;
  onCreate: (template: Template) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  onPreview,
  onCreate,
}) => {
  const isVip = template.tier === 'vip';
  const primaryColor = template.theme_config?.primaryColor || '#E11D48';

  return (
    <div
      className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col group hover:-translate-y-1.5 ${
        isVip
          ? 'border-amber-200/90 shadow-romantic hover:shadow-romantic-lg'
          : 'border-rose-border shadow-romantic hover:shadow-romantic-lg'
      }`}
    >
      {/* Thumbnail Mockup Container with Smooth Hover Scroll */}
      <div
        onClick={() => onPreview(template)}
        className="relative h-72 sm:h-80 overflow-hidden bg-rose-surface cursor-pointer"
      >
        {/* Long inner mockup page that scrolls gently on hover */}
        <div className="template-scroll-inner w-full">
          {/* Top Hero Image of Template */}
          <div className="relative h-72 sm:h-80 w-full">
            <img
              src={template.preview_image_url}
              alt={template.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-4 text-white text-center">
              <span className="text-[10px] uppercase tracking-[0.2em] text-pink-200">
                Save The Date
              </span>
              <p className="font-serif text-lg font-bold leading-tight mt-0.5">
                Quốc Việt & Như Ý
              </p>
              <span className="text-[10px] text-white/80 mt-0.5">20 . 11 . 2026</span>
            </div>
          </div>

          {/* Simulated lower page sections revealed on hover */}
          <div
            className="p-4 text-center space-y-2.5 border-t border-rose-border"
            style={{ backgroundColor: template.theme_config?.secondaryColor || '#FFF0F3' }}
          >
            <div className="w-8 h-0.5 mx-auto rounded-full" style={{ backgroundColor: primaryColor }} />
            <p className="font-serif text-xs font-bold text-rose-dark">
              Trân Trọng Kính Mời
            </p>
            <p className="text-[10px] text-rose-muted leading-relaxed">
              Sự hiện diện của Quý Khách là niềm vinh hạnh lớn lao cho gia đình chúng tôi.
            </p>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <div className="bg-white/90 rounded-lg p-1.5 text-[9px] font-semibold text-rose-dark border border-rose-border">
                Lễ Thành Hôn
                <span className="block text-[8px] font-normal text-rose-muted">11:00 • 20/11</span>
              </div>
              <div className="bg-white/90 rounded-lg p-1.5 text-[9px] font-semibold text-rose-dark border border-rose-border">
                Tiệc Cưới
                <span className="block text-[8px] font-normal text-rose-muted">18:00 • White Palace</span>
              </div>
            </div>
            <div
              className="py-1.5 rounded-full text-[9px] font-bold text-white shadow-sm"
              style={{ backgroundColor: primaryColor }}
            >
              Xác nhận tham dự (RSVP)
            </div>
          </div>
        </div>

        {/* Badge VIP / Miễn phí */}
        <div className="absolute top-3 left-3 z-10">
          {isVip ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md">
              <Crown className="w-3.5 h-3.5 mr-1" />
              VIP
            </span>
          ) : (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-surface text-rose-primary border border-rose-cherry shadow-sm">
              <Heart className="w-3.5 h-3.5 mr-1 fill-rose-primary" />
              Miễn phí
            </span>
          )}
        </div>

        {/* Hover Hint Pill */}
        <div className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full">
          Cuộn xem bố cục ↓
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider">
            <span className={isVip ? 'text-amber-700' : 'text-rose-primary'}>
              {template.code}
            </span>
            <span className="text-rose-muted">{template.category}</span>
          </div>

          <h3 className="font-serif text-base font-bold text-rose-dark mt-1.5 line-clamp-1 group-hover:text-rose-primary transition-colors">
            {template.name}
          </h3>

          <p className="text-xs text-rose-muted mt-1.5 line-clamp-2 leading-relaxed">
            {template.description}
          </p>
        </div>

        {/* 2 Action Buttons side by side */}
        <div className="pt-4 mt-4 border-t border-rose-border grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="inline-flex items-center justify-center py-2.5 px-3 rounded-xl text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/50 border border-rose-border transition-colors"
          >
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            Xem trước
          </button>

          <button
            type="button"
            onClick={() => onCreate(template)}
            className={`inline-flex items-center justify-center py-2.5 px-3 rounded-xl text-xs font-semibold text-white transition-all shadow-sm ${
              isVip
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700'
                : 'bg-rose-primary hover:bg-rose-accent'
            }`}
          >
            {isVip ? (
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            ) : (
              <Check className="w-3.5 h-3.5 mr-1.5" />
            )}
            Tạo thiệp
          </button>
        </div>
      </div>
    </div>
  );
};
