import React, { useState } from 'react';
import { Crown, Heart, Sparkles } from 'lucide-react';
import { SEED_TEMPLATES } from '../lib/seedData';
import { Template } from '../types/database';
import { TemplateCard } from '../components/templates/TemplateCard';
import { PreviewModal } from '../components/templates/PreviewModal';
import { useAuth } from '../context/AuthContext';

export const TemplatesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const { handleCreateWithTemplate } = useAuth();

  const categories = [
    'Tất cả',
    'Hồng lãng mạn',
    'Hiện đại tối giản',
    'Hoa lá nghệ thuật',
    'Truyền thống sang trọng',
  ];

  const filteredTemplates = SEED_TEMPLATES.filter((tpl) => {
    if (selectedCategory === 'Tất cả') return true;
    return tpl.category === selectedCategory;
  });

  const vipTemplates = filteredTemplates.filter((t) => t.tier === 'vip');
  const freeTemplates = filteredTemplates.filter((t) => t.tier === 'free');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase bg-rose-surface px-3.5 py-1 rounded-full border border-rose-cherry">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
          Bộ sưu tập 2026
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Kho Giao Diện Thiệp Cưới Độc Quyền
        </h1>
        <p className="text-sm sm:text-base text-rose-muted">
          Di chuột lên ảnh mẫu để xem cuộn bố cục trang thiệp, hoặc bấm <strong>Xem trước</strong> để trải nghiệm ngay trên khung nhìn Điện thoại / Máy tính.
        </p>
      </div>

      {/* Style Filter Categories */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-rose-primary text-white shadow-md shadow-rose-primary/20 font-semibold'
                : 'bg-white text-rose-dark hover:bg-rose-surface border border-rose-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* KHU VỰC 1: GIAO DIỆN VIP */}
      {vipTemplates.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-start sm:items-center space-x-3.5 border-b border-amber-200/80 pb-4">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 text-white flex items-center justify-center shadow-md shrink-0">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-rose-dark flex flex-wrap items-center gap-2">
                Giao Diện VIP (Premium Templates)
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  {vipTemplates.length} mẫu
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-rose-muted mt-0.5">
                Thiết kế độc quyền, hiệu ứng chuyển cảnh mượt mà, tùy biến bảng màu và mở khóa toàn bộ tính năng cao cấp.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vipTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onPreview={(tpl) => setPreviewTemplate(tpl)}
                onCreate={(tpl) => handleCreateWithTemplate(tpl)}
              />
            ))}
          </div>
        </section>
      )}

      {/* KHU VỰC 2: GIAO DIỆN MIỄN PHÍ */}
      {freeTemplates.length > 0 && (
        <section className="space-y-6 pt-4">
          <div className="flex items-start sm:items-center space-x-3.5 border-b border-rose-border pb-4">
            <div className="w-11 h-11 rounded-2xl bg-rose-primary text-white flex items-center justify-center shadow-md shadow-rose-primary/20 shrink-0">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-rose-dark flex flex-wrap items-center gap-2">
                Giao Diện Miễn Phí (Free Templates)
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-rose-surface text-rose-primary border border-rose-cherry">
                  {freeTemplates.length} mẫu
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-rose-muted mt-0.5">
                Tinh tế, tối ưu hiển thị điện thoại, đầy đủ thông tin đám cưới cơ bản hoàn toàn miễn phí.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {freeTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onPreview={(tpl) => setPreviewTemplate(tpl)}
                onCreate={(tpl) => handleCreateWithTemplate(tpl)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Modal Xem Trước Desktop / Mobile */}
      <PreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={(tpl) => handleCreateWithTemplate(tpl)}
      />
    </div>
  );
};
