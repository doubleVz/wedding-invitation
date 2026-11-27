import React from 'react';
import { Sparkles, Trash2, Plus } from 'lucide-react';
import { CustomBlock } from '../../types/database';
import { FontTextInput } from './FontTextInput';
import { ImageUploadField } from './ImageUploadField';

interface CustomBlockFormProps {
  block: CustomBlock;
  onChange: (updated: CustomBlock) => void;
  onDelete: () => void;
}

export const CustomBlockForm: React.FC<CustomBlockFormProps> = ({
  block,
  onChange,
  onDelete,
}) => {
  const typeLabelMap: Record<CustomBlock['type'], string> = {
    dresscode: 'Quy định trang phục (Dresscode)',
    timeline: 'Lịch trình ngày cưới',
    thank_you: 'Lời cảm ơn (Thank You)',
    custom: 'Khối nội dung tự do',
  };

  const update = (patch: Partial<CustomBlock>) => {
    onChange({ ...block, ...patch });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-rose-border pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold text-rose-dark">
              {typeLabelMap[block.type]}
            </h2>
            <p className="text-[11px] text-rose-muted">
              Khối tùy chọn động • Tự do chỉnh sửa font &amp; nội dung
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (window.confirm(`Xóa khối "${block.menu_title || block.heading}"?`)) {
              onDelete();
            }
          }}
          className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" />
          Xóa khối
        </button>
      </div>

      <FontTextInput
        label="Tên hiển thị trên Cây Menu"
        value={block.menu_title}
        onChange={(val) => update({ menu_title: val })}
        font={block.content_font || 'Be Vietnam Pro'}
        onFontChange={(fontName) => update({ content_font: fontName })}
        placeholder="VD: Dresscode"
      />

      <FontTextInput
        label="Tiêu đề khối"
        value={block.heading}
        onChange={(val) => update({ heading: val })}
        font={block.heading_font || 'Playfair Display'}
        onFontChange={(fontName) => update({ heading_font: fontName })}
        size={block.heading_size || 'md'}
        onSizeChange={(s) => update({ heading_size: s })}
        color={block.heading_color || '#3F2E36'}
        onColorChange={(c) => update({ heading_color: c })}
      />

      <FontTextInput
        label="Nội dung đoạn văn"
        multiline
        rows={3}
        value={block.content}
        onChange={(val) => update({ content: val })}
        font={block.content_font || 'Be Vietnam Pro'}
        onFontChange={(fontName) => update({ content_font: fontName })}
        size={block.content_size || 'md'}
        onSizeChange={(s) => update({ content_size: s })}
        color={block.content_color || '#7A5C68'}
        onColorChange={(c) => update({ content_color: c })}
      />

      {/* Dresscode color swatches */}
      {block.type === 'dresscode' && (
        <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-dark">
              Bảng màu trang phục gợi ý
            </span>
            <button
              type="button"
              onClick={() =>
                update({
                  extra_items: [
                    ...(block.extra_items || []),
                    { label: 'Màu mới', color: '#FBCFE8' },
                  ],
                })
              }
              className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-primary text-white"
            >
              <Plus className="w-3 h-3 mr-1" />
              Thêm màu
            </button>
          </div>

          <div className="space-y-2">
            {(block.extra_items || []).map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="color"
                  value={item.color || '#FBCFE8'}
                  onChange={(e) => {
                    const next = [...(block.extra_items || [])];
                    next[idx] = { ...next[idx], color: e.target.value };
                    update({ extra_items: next });
                  }}
                  className="w-8 h-8 rounded-lg border border-rose-border p-0.5 bg-white cursor-pointer"
                />
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => {
                    const next = [...(block.extra_items || [])];
                    next[idx] = { ...next[idx], label: e.target.value };
                    update({ extra_items: next });
                  }}
                  className="flex-1 px-3 py-1.5 rounded-xl border border-rose-border text-xs bg-white"
                  placeholder="VD: Hồng Pastel"
                />
                <button
                  type="button"
                  onClick={() =>
                    update({
                      extra_items: (block.extra_items || []).filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-rose-muted hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timeline schedule rows */}
      {block.type === 'timeline' && (
        <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-dark">
              Các khung giờ lịch trình
            </span>
            <button
              type="button"
              onClick={() =>
                update({
                  extra_items: [
                    ...(block.extra_items || []),
                    { time: '19:00', label: 'Khai tiệc & Chung vui' },
                  ],
                })
              }
              className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-primary text-white"
            >
              <Plus className="w-3 h-3 mr-1" />
              Thêm khung giờ
            </button>
          </div>

          <div className="space-y-2">
            {(block.extra_items || []).map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={item.time || ''}
                  onChange={(e) => {
                    const next = [...(block.extra_items || [])];
                    next[idx] = { ...next[idx], time: e.target.value };
                    update({ extra_items: next });
                  }}
                  className="w-20 px-2.5 py-1.5 rounded-xl border border-rose-border text-xs bg-white font-semibold"
                  placeholder="18:00"
                />
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => {
                    const next = [...(block.extra_items || [])];
                    next[idx] = { ...next[idx], label: e.target.value };
                    update({ extra_items: next });
                  }}
                  className="flex-1 px-3 py-1.5 rounded-xl border border-rose-border text-xs bg-white"
                  placeholder="Hoạt động (VD: Đón khách & Chụp ảnh)"
                />
                <button
                  type="button"
                  onClick={() =>
                    update({
                      extra_items: (block.extra_items || []).filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 text-rose-muted hover:text-red-600"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional image for custom / thank_you / dresscode */}
      <ImageUploadField
        label="Ảnh minh họa khối (tùy chọn)"
        value={block.image_url || ''}
        folder="custom-blocks"
        onChange={(url) => update({ image_url: url })}
      />
    </div>
  );
};
