import React, { useEffect, useRef, useState } from 'react';
import { Type, ChevronDown, Check } from 'lucide-react';
import { VIETNAMESE_FONTS, getFontCssFamily } from '../../lib/vietnameseFonts';

interface FontTextInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  font?: string;
  onFontChange: (fontName: string) => void;
  size?: 'sm' | 'md' | 'lg';
  onSizeChange?: (size: 'sm' | 'md' | 'lg') => void;
  color?: string;
  onColorChange?: (color: string) => void;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  defaultFont?: string;
}

export const FontTextInput: React.FC<FontTextInputProps> = ({
  label,
  value,
  onChange,
  font,
  onFontChange,
  size,
  onSizeChange,
  color,
  onColorChange,
  multiline = false,
  rows = 3,
  placeholder,
  defaultFont = 'Be Vietnam Pro',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const activeFont = font || defaultFont;

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const categories = [
    'Script & Thư pháp',
    'Cổ điển (Serif)',
    'Hiện đại (Sans-serif)',
  ] as const;

  return (
    <div className="space-y-1.5">
      {/* Header Row: Label + Integrated Font Dropdown + Optional Size/Color */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <label className="text-xs font-semibold text-rose-dark">{label}</label>

        <div className="flex items-center gap-1.5" ref={dropdownRef}>
          {/* Optional Size Selector */}
          {onSizeChange && (
            <select
              value={size || 'md'}
              onChange={(e) => onSizeChange(e.target.value as 'sm' | 'md' | 'lg')}
              className="px-1.5 py-1 rounded-lg border border-rose-border bg-white text-[11px] text-rose-muted outline-none focus:border-rose-primary"
              title="Cỡ chữ"
            >
              <option value="sm">Nhỏ</option>
              <option value="md">Vừa</option>
              <option value="lg">Lớn</option>
            </select>
          )}

          {/* Optional Color Picker */}
          {onColorChange && (
            <input
              type="color"
              value={color || '#3F2E36'}
              onChange={(e) => onColorChange(e.target.value)}
              className="w-6 h-6 p-0.5 rounded-lg border border-rose-border bg-white cursor-pointer"
              title="Màu chữ"
            />
          )}

          {/* Font Picker Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-cherry bg-rose-surface/70 hover:bg-rose-surface text-[11px] font-medium text-rose-primary transition-colors max-w-[170px]"
              title="Chọn Font chữ Việt hóa"
            >
              <Type className="w-3 h-3 shrink-0" />
              <span
                className="truncate"
                style={{ fontFamily: getFontCssFamily(activeFont) }}
              >
                {activeFont}
              </span>
              <ChevronDown className="w-3 h-3 shrink-0" />
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-1.5 w-64 max-h-72 overflow-y-auto bg-white rounded-2xl border border-rose-border shadow-xl z-50 p-2 space-y-2 animate-in fade-in slide-in-from-top-1 duration-150">
                {categories.map((cat) => (
                  <div key={cat} className="space-y-1">
                    <p className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rose-muted bg-rose-bg rounded-md">
                      {cat}
                    </p>
                    {VIETNAMESE_FONTS.filter((f) => f.category === cat).map((f) => {
                      const isSelected = activeFont === f.name;
                      return (
                        <button
                          key={f.name}
                          type="button"
                          onClick={() => {
                            onFontChange(f.name);
                            setIsOpen(false);
                          }}
                          className={`w-full px-2.5 py-1.5 rounded-xl text-left flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'bg-rose-surface text-rose-primary'
                              : 'hover:bg-rose-bg text-rose-dark'
                          }`}
                        >
                          <div className="min-w-0">
                            <p
                              className="text-sm leading-tight truncate"
                              style={{ fontFamily: getFontCssFamily(f.name) }}
                            >
                              {f.name}
                            </p>
                            <p className="text-[10px] text-rose-muted truncate">
                              {f.description} • Hạnh phúc trăm năm
                            </p>
                          </div>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-rose-primary shrink-0 ml-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Text Input or Textarea rendered in selected Font */}
      {multiline ? (
        <textarea
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            fontFamily: getFontCssFamily(activeFont),
            color: color || undefined,
          }}
          className="w-full px-3.5 py-2.5 rounded-xl border border-rose-border bg-white text-sm outline-none focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/40 transition-all"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            fontFamily: getFontCssFamily(activeFont),
            color: color || undefined,
          }}
          className="w-full px-3.5 py-2 rounded-xl border border-rose-border bg-white text-sm outline-none focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/40 transition-all"
        />
      )}
    </div>
  );
};
