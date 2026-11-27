import React from 'react';
import { DoorOpen, Eye } from 'lucide-react';
import { GateConfig, GateStyle, Wedding } from '../../types/database';
import { FontTextInput } from './FontTextInput';
import { ImageUploadField } from './ImageUploadField';

interface GateEditorFormProps {
  wedding: Wedding;
  onChange: (nextGate: GateConfig) => void;
  onTestGate: () => void;
}

export const GateEditorForm: React.FC<GateEditorFormProps> = ({
  wedding,
  onChange,
  onTestGate,
}) => {
  const gate: GateConfig = wedding.gate_config || {
    enabled: true,
    style: 'envelope',
    cover_image_url: wedding.cover_image_url,
    subtitle: 'Trân trọng kính mời',
    couple_title: `${wedding.groom_name} & ${wedding.bride_name}`,
    button_text: 'Mở thiệp cưới',
    button_color: wedding.settings?.primary_color || '#E11D48',
    overlay_opacity: 0.55,
    title_font: 'Great Vibes',
    body_font: 'Be Vietnam Pro',
    subtitle_color: '#7A5C68',
  };

  const gateStyles: Array<{ id: GateStyle; label: string; desc: string }> = [
    { id: 'envelope', label: 'Phong bì niêm phong sáp', desc: 'Mở lá thư trang trọng' },
    { id: 'double-door', label: 'Cánh cửa đôi sang trọng', desc: 'Tách 2 cánh cửa sang 2 bên' },
    { id: 'curtain', label: 'Kéo rèm lụa hồng', desc: 'Vén màn lụa lãng mạn' },
    { id: 'fade', label: 'Hiệu ứng mờ dần (Fade)', desc: 'Chuyển cảnh nhẹ nhàng' },
  ];

  const updateGate = (patch: Partial<GateConfig>) => {
    onChange({ ...gate, ...patch });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-rose-border pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
            <DoorOpen className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold text-rose-dark">
              Phần Mở Thiệp (Gate)
            </h2>
            <p className="text-[11px] text-rose-muted">
              Màn hình chào đầu tiên khi khách bấm vào link thiệp
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onTestGate}
          className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-surface text-rose-primary border border-rose-cherry hover:bg-rose-cherry/40 transition-colors"
        >
          <Eye className="w-3.5 h-3.5 mr-1" />
          Xem thử Gate
        </button>
      </div>

      {/* Enable/Disable Gate */}
      <label className="flex items-center justify-between p-3.5 rounded-2xl bg-rose-bg border border-rose-border cursor-pointer">
        <div>
          <span className="text-xs font-bold text-rose-dark block">
            Bật màn hình Gate mở thiệp
          </span>
          <span className="text-[11px] text-rose-muted">
            Khách sẽ thấy thiệp chào mừng và nhấn nút mở nhạc nền
          </span>
        </div>
        <input
          type="checkbox"
          checked={gate.enabled}
          onChange={(e) => updateGate({ enabled: e.target.checked })}
          className="w-4 h-4 accent-rose-primary rounded"
        />
      </label>

      {/* Gate Animation Style */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-rose-dark">
          Kiểu hiệu ứng mở Gate
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {gateStyles.map((item) => {
            const active = gate.style === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => updateGate({ style: item.id })}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  active
                    ? 'border-rose-primary bg-rose-surface shadow-sm'
                    : 'border-rose-border bg-white hover:bg-rose-bg'
                }`}
              >
                <p className="text-xs font-bold text-rose-dark">{item.label}</p>
                <p className="text-[10px] text-rose-muted mt-0.5">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Gate Cover Photo */}
      <ImageUploadField
        label="Ảnh bìa màn hình mở thiệp"
        value={gate.cover_image_url || wedding.cover_image_url}
        folder="gate-covers"
        onChange={(url) => updateGate({ cover_image_url: url })}
      />

      {/* Gate Couple Title with FontTextInput */}
      <FontTextInput
        label="Tên cặp đôi hiển thị trên Gate"
        value={gate.couple_title ?? `${wedding.groom_name} & ${wedding.bride_name}`}
        onChange={(val) => updateGate({ couple_title: val })}
        font={gate.title_font || 'Great Vibes'}
        onFontChange={(fontName) => updateGate({ title_font: fontName })}
        placeholder="VD: Quốc Việt & Như Ý"
      />

      {/* Gate Subtitle with FontTextInput */}
      <FontTextInput
        label="Tiêu đề mở đầu (phía trên tên khách mời)"
        value={gate.subtitle}
        onChange={(val) => updateGate({ subtitle: val })}
        font={gate.body_font || 'Be Vietnam Pro'}
        onFontChange={(fontName) => updateGate({ body_font: fontName })}
        color={gate.subtitle_color || '#7A5C68'}
        onColorChange={(c) => updateGate({ subtitle_color: c })}
        placeholder="VD: Trân trọng kính mời"
      />

      {/* Button Text & Color */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-9">
          <FontTextInput
            label="Chữ trên nút mở thiệp"
            value={gate.button_text}
            onChange={(val) => updateGate({ button_text: val })}
            font={gate.body_font || 'Be Vietnam Pro'}
            onFontChange={(fontName) => updateGate({ body_font: fontName })}
            placeholder="VD: Mở thiệp cưới"
          />
        </div>
        <div className="sm:col-span-3 space-y-1.5">
          <label className="block text-xs font-semibold text-rose-dark">Màu nút</label>
          <input
            type="color"
            value={gate.button_color || '#E11D48'}
            onChange={(e) => updateGate({ button_color: e.target.value })}
            className="w-full h-10 p-1 rounded-xl border border-rose-border bg-white cursor-pointer"
          />
        </div>
      </div>

      {/* Overlay Opacity */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <label className="font-semibold text-rose-dark">Độ tối lớp phủ nền ảnh</label>
          <span className="text-rose-muted font-mono">
            {Math.round((gate.overlay_opacity ?? 0.55) * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={0.15}
          max={0.85}
          step={0.05}
          value={gate.overlay_opacity ?? 0.55}
          onChange={(e) => updateGate({ overlay_opacity: Number(e.target.value) })}
          className="w-full accent-rose-primary"
        />
      </div>
    </div>
  );
};
