import React from 'react';
import { Palette, Music, Sparkles, SlidersHorizontal } from 'lucide-react';
import { GlobalEffectType, ScrollAnimationType, Wedding } from '../../types/database';
import { SEED_TEMPLATES } from '../../lib/seedData';
import { VIETNAMESE_FONTS, getFontCssFamily } from '../../lib/vietnameseFonts';

interface GlobalThemeFormProps {
  wedding: Wedding;
  onChange: (next: Wedding) => void;
}

const MUSIC_PRESETS = [
  {
    label: 'Romantic Wedding Kiss (Mặc định)',
    url: 'https://assets.mixkit.co/music/preview/mixkit-romantic-wedding-kiss-640.mp3',
  },
  {
    label: 'Beautiful Dream (Piano nhẹ nhàng)',
    url: 'https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3',
  },
  {
    label: 'Wedding Bells (Giai điệu hạnh phúc)',
    url: 'https://assets.mixkit.co/music/preview/mixkit-wedding-harp-672.mp3',
  },
];

const COLOR_PRESETS = [
  { name: 'Hồng Pastel', color: '#E11D48' },
  { name: 'Đỏ Đô Truyền Thống', color: '#9D174D' },
  { name: 'Vàng Kem Hoàng Gia', color: '#D97706' },
  { name: 'Xanh Mint Nhẹ Nhàng', color: '#059669' },
];

const GLOBAL_EFFECTS: Array<{ id: GlobalEffectType; label: string }> = [
  { id: 'none', label: 'Không hiệu ứng' },
  { id: 'petals', label: 'Cánh hoa đào rơi' },
  { id: 'hearts', label: 'Trái tim hồng bay' },
  { id: 'sparkles', label: 'Ánh kim tuyến lấp lánh' },
  { id: 'snow', label: 'Bông tuyết nhẹ' },
];

const SCROLL_ANIMATIONS: Array<{ id: ScrollAnimationType; label: string }> = [
  { id: 'fade-up', label: 'Mượt mà (Fade Up)' },
  { id: 'zoom-in', label: 'Phóng to nhẹ (Zoom In)' },
  { id: 'none', label: 'Tắt hiệu ứng cuộn' },
];

export const GlobalThemeForm: React.FC<GlobalThemeFormProps> = ({
  wedding,
  onChange,
}) => {
  const settings = wedding.settings;

  const updateSettings = (patch: Partial<typeof settings>) => {
    onChange({
      ...wedding,
      settings: { ...settings, ...patch },
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 border-b border-rose-border pb-3">
        <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
          <Palette className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-serif text-lg font-bold text-rose-dark">
            Giao Diện Web &amp; Hiệu Ứng
          </h2>
          <p className="text-[11px] text-rose-muted">
            Cấu hình màu sắc, font mặc định, nhạc nền &amp; hiệu ứng toàn trang
          </p>
        </div>
      </div>

      {/* 1. Template Switcher */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-rose-dark">
          Đổi mẫu giao diện (Free / VIP)
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          {SEED_TEMPLATES.map((tpl) => {
            const active = wedding.template_code === tpl.code;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onChange({ ...wedding, template_code: tpl.code })}
                className={`p-2 rounded-2xl border text-left flex items-center space-x-2 transition-all ${
                  active
                    ? 'border-rose-primary bg-rose-surface shadow-sm'
                    : 'border-rose-border bg-white hover:bg-rose-bg'
                }`}
              >
                <img
                  src={tpl.preview_image_url}
                  alt={tpl.name}
                  className="w-9 h-11 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-rose-primary">
                    {tpl.code} ({tpl.tier.toUpperCase()})
                  </p>
                  <p className="text-[11px] font-semibold text-rose-dark truncate">
                    {tpl.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Primary Color Palette */}
      <div className="space-y-2 pt-2 border-t border-rose-border">
        <label className="block text-xs font-semibold text-rose-dark">
          Bảng màu chủ đạo toàn trang
        </label>
        <div className="grid grid-cols-2 gap-2">
          {COLOR_PRESETS.map((preset) => {
            const active = (settings.primary_color || '#E11D48') === preset.color;
            return (
              <button
                key={preset.color}
                type="button"
                onClick={() =>
                  updateSettings({ primary_color: preset.color, theme_color: preset.color })
                }
                className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all ${
                  active
                    ? 'border-rose-primary bg-rose-surface font-semibold'
                    : 'border-rose-border bg-white hover:bg-rose-bg'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full shrink-0 border border-black/10"
                  style={{ backgroundColor: preset.color }}
                />
                <span className="truncate">{preset.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-rose-muted">Hoặc tự chọn mã màu nhấn:</span>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={settings.primary_color || '#E11D48'}
              onChange={(e) =>
                updateSettings({ primary_color: e.target.value, theme_color: e.target.value })
              }
              className="w-8 h-8 rounded-lg border border-rose-border bg-white cursor-pointer"
            />
            <span className="text-xs font-mono text-rose-dark">
              {settings.primary_color || '#E11D48'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Default Global Fonts */}
      <div className="space-y-3 pt-2 border-t border-rose-border">
        <label className="block text-xs font-semibold text-rose-dark">
          Font chữ mặc định toàn trang
        </label>

        <div className="grid grid-cols-1 gap-2.5">
          {[
            {
              key: 'couple_name_font' as const,
              label: 'Font Tên Cô dâu & Chú rể',
              fallback: 'Dancing Script',
            },
            {
              key: 'heading_font' as const,
              label: 'Font Tiêu đề các mục',
              fallback: 'Playfair Display',
            },
            {
              key: 'body_font' as const,
              label: 'Font Nội dung văn bản',
              fallback: 'Be Vietnam Pro',
            },
          ].map((item) => {
            const val = settings[item.key] || item.fallback;
            return (
              <div key={item.key} className="space-y-1">
                <span className="text-[11px] text-rose-muted">{item.label}</span>
                <select
                  value={val}
                  onChange={(e) => updateSettings({ [item.key]: e.target.value })}
                  style={{ fontFamily: getFontCssFamily(val) }}
                  className="w-full px-3 py-2 rounded-xl border border-rose-border bg-white text-sm outline-none focus:border-rose-primary"
                >
                  {VIETNAMESE_FONTS.map((f) => (
                    <option
                      key={f.name}
                      value={f.name}
                      style={{ fontFamily: getFontCssFamily(f.name) }}
                    >
                      {f.name} — {f.description}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Background Music */}
      <div className="space-y-2 pt-2 border-t border-rose-border">
        <label className="block text-xs font-semibold text-rose-dark flex items-center">
          <Music className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
          Nhạc nền tự động
        </label>
        <select
          value={wedding.music_url || ''}
          onChange={(e) => onChange({ ...wedding, music_url: e.target.value })}
          className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white outline-none"
        >
          {MUSIC_PRESETS.map((m) => (
            <option key={m.url} value={m.url}>
              {m.label}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Hoặc dán link file MP3 riêng..."
          value={wedding.music_url || ''}
          onChange={(e) => onChange({ ...wedding, music_url: e.target.value })}
          className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white outline-none"
        />
      </div>

      {/* 5. Global Falling Effects & Scroll Animation */}
      <div className="space-y-3 pt-2 border-t border-rose-border">
        <label className="block text-xs font-semibold text-rose-dark flex items-center">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
          Hiệu ứng rơi toàn màn hình
        </label>
        <div className="grid grid-cols-2 gap-2">
          {GLOBAL_EFFECTS.map((ef) => {
            const currentEffect =
              settings.global_effect || (settings.petal_effect ? 'petals' : 'none');
            const active = currentEffect === ef.id;
            return (
              <button
                key={ef.id}
                type="button"
                onClick={() =>
                  updateSettings({
                    global_effect: ef.id,
                    petal_effect: ef.id !== 'none',
                  })
                }
                className={`px-3 py-2 rounded-xl border text-xs font-medium text-left transition-all ${
                  active
                    ? 'border-rose-primary bg-rose-surface text-rose-primary font-semibold'
                    : 'border-rose-border bg-white text-rose-dark hover:bg-rose-bg'
                }`}
              >
                {ef.label}
              </button>
            );
          })}
        </div>

        <label className="block text-xs font-semibold text-rose-dark flex items-center pt-1">
          <SlidersHorizontal className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
          Hiệu ứng chuyển động khi cuộn trang
        </label>
        <select
          value={settings.scroll_animation || 'fade-up'}
          onChange={(e) =>
            updateSettings({
              scroll_animation: e.target.value as ScrollAnimationType,
            })
          }
          className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white outline-none"
        >
          {SCROLL_ANIMATIONS.map((sa) => (
            <option key={sa.id} value={sa.id}>
              {sa.label}
            </option>
          ))}
        </select>
      </div>

      {/* 6. Guestbook & Publish Toggles */}
      <div className="space-y-2 pt-2 border-t border-rose-border">
        {[
          {
            label: 'Hiển thị Sổ lưu bút lời chúc ở cuối trang',
            checked: settings.show_guestbook,
            onChange: (val: boolean) => updateSettings({ show_guestbook: val }),
          },
          {
            label: 'Hiển thị công khai trong mục Cặp đôi đã tạo',
            checked: wedding.is_public_showcase,
            onChange: (val: boolean) =>
              onChange({ ...wedding, is_public_showcase: val }),
          },
        ].map((t, i) => (
          <label
            key={i}
            className="flex items-center justify-between p-3 rounded-xl bg-rose-bg border border-rose-border cursor-pointer"
          >
            <span className="text-xs font-medium text-rose-dark">{t.label}</span>
            <input
              type="checkbox"
              checked={t.checked}
              onChange={(e) => t.onChange(e.target.checked)}
              className="w-4 h-4 accent-rose-primary rounded"
            />
          </label>
        ))}
      </div>
    </div>
  );
};
