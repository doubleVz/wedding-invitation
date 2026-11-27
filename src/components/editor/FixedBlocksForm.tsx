import React, { useRef, useState } from 'react';
import {
  Plus,
  Trash2,
  Wand2,
  Upload,
  Loader2,
  FileText,
  Heart,
  Calendar,
  Images,
  QrCode,
} from 'lucide-react';
import { TextStyleConfig, Wedding } from '../../types/database';
import { generateSlug, uploadWeddingMedia } from '../../lib/weddingService';
import { FixedBlockKey } from './EditorTreeSidebar';
import { FontTextInput } from './FontTextInput';
import { ImageUploadField } from './ImageUploadField';

interface FixedBlocksFormProps {
  blockKey: FixedBlockKey;
  wedding: Wedding;
  onChange: (next: Wedding) => void;
}

export const FixedBlocksForm: React.FC<FixedBlocksFormProps> = ({
  blockKey,
  wedding,
  onChange,
}) => {
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const textStyles = wedding.settings?.text_styles || {};

  const getStyle = (key: string, defaultFont = 'Be Vietnam Pro'): TextStyleConfig =>
    textStyles[key] || { font: defaultFont, size: 'md' };

  const setStyle = (key: string, patch: Partial<TextStyleConfig>) => {
    const prev = textStyles[key] || {};
    onChange({
      ...wedding,
      settings: {
        ...wedding.settings,
        text_styles: {
          ...textStyles,
          [key]: { ...prev, ...patch },
        },
      },
    });
  };

  const handleMultiGalleryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    try {
      const urls = await Promise.all(
        Array.from(files).map((file) => uploadWeddingMedia(file, 'gallery'))
      );
      onChange({
        ...wedding,
        gallery_images: [...wedding.gallery_images, ...urls],
      });
    } finally {
      setUploadingGallery(false);
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  };

  if (blockKey === 'basic_info') {
    const coupleFont = wedding.settings?.couple_name_font || 'Dancing Script';
    const openingStyle = getStyle('opening_message', 'Lora');
    const groomBioStyle = getStyle('groom_bio', 'Be Vietnam Pro');
    const brideBioStyle = getStyle('bride_bio', 'Be Vietnam Pro');

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-rose-border pb-3">
          <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold text-rose-dark">
              Thông Tin Cơ Bản
            </h2>
            <p className="text-[11px] text-rose-muted">
              Tên cặp đôi, bố mẹ hai bên, ngày cưới &amp; lời ngỏ
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <FontTextInput
            label="Tên Chú rể (ngắn)"
            value={wedding.groom_name}
            onChange={(val) => onChange({ ...wedding, groom_name: val })}
            font={coupleFont}
            onFontChange={(fontName) =>
              onChange({
                ...wedding,
                settings: { ...wedding.settings, couple_name_font: fontName },
              })
            }
          />
          <FontTextInput
            label="Tên Cô dâu (ngắn)"
            value={wedding.bride_name}
            onChange={(val) => onChange({ ...wedding, bride_name: val })}
            font={coupleFont}
            onFontChange={(fontName) =>
              onChange({
                ...wedding,
                settings: { ...wedding.settings, couple_name_font: fontName },
              })
            }
          />
        </div>

        {/* Slug & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-rose-dark mb-1">
              Đường dẫn thiệp (Slug)
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={wedding.slug}
                onChange={(e) => onChange({ ...wedding, slug: e.target.value })}
                className="flex-1 px-3 py-2 rounded-xl border border-rose-border text-xs font-mono outline-none focus:border-rose-primary"
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...wedding,
                    slug: generateSlug(wedding.groom_name, wedding.bride_name),
                  })
                }
                className="px-2.5 py-2 rounded-xl bg-rose-surface text-rose-primary border border-rose-cherry hover:bg-rose-cherry/40 text-xs"
                title="Tạo slug tự động"
              >
                <Wand2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-rose-dark mb-1">
              Ngày cưới chính thức
            </label>
            <input
              type="date"
              value={wedding.wedding_date}
              onChange={(e) =>
                onChange({ ...wedding, wedding_date: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
            />
          </div>
        </div>

        <ImageUploadField
          label="Ảnh bìa Hero trang chính"
          value={wedding.cover_image_url}
          folder="covers"
          onChange={(url) => onChange({ ...wedding, cover_image_url: url })}
        />

        <FontTextInput
          label="Lời ngỏ chào mừng khách mời"
          multiline
          rows={3}
          value={wedding.opening_message || ''}
          onChange={(val) => onChange({ ...wedding, opening_message: val })}
          font={openingStyle.font}
          onFontChange={(fontName) => setStyle('opening_message', { font: fontName })}
          size={openingStyle.size}
          onSizeChange={(s) => setStyle('opening_message', { size: s })}
          color={openingStyle.color}
          onColorChange={(c) => setStyle('opening_message', { color: c })}
        />

        {/* Groom Info */}
        <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3">
          <h4 className="font-serif text-sm font-bold text-rose-primary">
            Thông tin Chú rể &amp; Nhà trai
          </h4>
          <FontTextInput
            label="Họ tên đầy đủ Chú rể"
            value={wedding.groom_info.full_name}
            onChange={(val) =>
              onChange({
                ...wedding,
                groom_info: { ...wedding.groom_info, full_name: val },
              })
            }
            font={getStyle('groom_fullname', 'Playfair Display').font}
            onFontChange={(fontName) =>
              setStyle('groom_fullname', { font: fontName })
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <FontTextInput
              label="Họ tên Bố"
              value={wedding.groom_info.father || ''}
              onChange={(val) =>
                onChange({
                  ...wedding,
                  groom_info: { ...wedding.groom_info, father: val },
                })
              }
              font={getStyle('parents_font', 'Be Vietnam Pro').font}
              onFontChange={(fontName) =>
                setStyle('parents_font', { font: fontName })
              }
            />
            <FontTextInput
              label="Họ tên Mẹ"
              value={wedding.groom_info.mother || ''}
              onChange={(val) =>
                onChange({
                  ...wedding,
                  groom_info: { ...wedding.groom_info, mother: val },
                })
              }
              font={getStyle('parents_font', 'Be Vietnam Pro').font}
              onFontChange={(fontName) =>
                setStyle('parents_font', { font: fontName })
              }
            />
          </div>
          <FontTextInput
            label="Giới thiệu ngắn Chú rể"
            multiline
            rows={2}
            value={wedding.groom_info.bio || ''}
            onChange={(val) =>
              onChange({
                ...wedding,
                groom_info: { ...wedding.groom_info, bio: val },
              })
            }
            font={groomBioStyle.font}
            onFontChange={(fontName) => setStyle('groom_bio', { font: fontName })}
          />
          <ImageUploadField
            label="Ảnh đại diện Chú rể"
            value={wedding.groom_info.avatar_url || ''}
            folder="avatars"
            onChange={(url) =>
              onChange({
                ...wedding,
                groom_info: { ...wedding.groom_info, avatar_url: url },
              })
            }
          />
        </div>

        {/* Bride Info */}
        <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3">
          <h4 className="font-serif text-sm font-bold text-rose-primary">
            Thông tin Cô dâu &amp; Nhà gái
          </h4>
          <FontTextInput
            label="Họ tên đầy đủ Cô dâu"
            value={wedding.bride_info.full_name}
            onChange={(val) =>
              onChange({
                ...wedding,
                bride_info: { ...wedding.bride_info, full_name: val },
              })
            }
            font={getStyle('bride_fullname', 'Playfair Display').font}
            onFontChange={(fontName) =>
              setStyle('bride_fullname', { font: fontName })
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <FontTextInput
              label="Họ tên Bố"
              value={wedding.bride_info.father || ''}
              onChange={(val) =>
                onChange({
                  ...wedding,
                  bride_info: { ...wedding.bride_info, father: val },
                })
              }
              font={getStyle('parents_font', 'Be Vietnam Pro').font}
              onFontChange={(fontName) =>
                setStyle('parents_font', { font: fontName })
              }
            />
            <FontTextInput
              label="Họ tên Mẹ"
              value={wedding.bride_info.mother || ''}
              onChange={(val) =>
                onChange({
                  ...wedding,
                  bride_info: { ...wedding.bride_info, mother: val },
                })
              }
              font={getStyle('parents_font', 'Be Vietnam Pro').font}
              onFontChange={(fontName) =>
                setStyle('parents_font', { font: fontName })
              }
            />
          </div>
          <FontTextInput
            label="Giới thiệu ngắn Cô dâu"
            multiline
            rows={2}
            value={wedding.bride_info.bio || ''}
            onChange={(val) =>
              onChange({
                ...wedding,
                bride_info: { ...wedding.bride_info, bio: val },
              })
            }
            font={brideBioStyle.font}
            onFontChange={(fontName) => setStyle('bride_bio', { font: fontName })}
          />
          <ImageUploadField
            label="Ảnh đại diện Cô dâu"
            value={wedding.bride_info.avatar_url || ''}
            folder="avatars"
            onChange={(url) =>
              onChange({
                ...wedding,
                bride_info: { ...wedding.bride_info, avatar_url: url },
              })
            }
          />
        </div>
      </div>
    );
  }

  if (blockKey === 'love_story') {
    const sectionHeadingStyle = getStyle('story_section_heading', 'Playfair Display');

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-rose-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-rose-dark">
                Câu Chuyện Tình Yêu
              </h2>
              <p className="text-[11px] text-rose-muted">
                Các cột mốc kỷ niệm &amp; tùy chỉnh Font từng mốc
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onChange({
                ...wedding,
                love_stories: [
                  ...wedding.love_stories,
                  {
                    id: `st-${Date.now()}`,
                    date: '14/02/2026',
                    title: 'Cột mốc mới',
                    description: 'Khoảnh khắc đáng nhớ của hai chúng mình...',
                    image_url:
                      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
                    title_font: sectionHeadingStyle.font || 'Playfair Display',
                    body_font: 'Be Vietnam Pro',
                  },
                ],
              })
            }
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-primary text-white hover:bg-rose-accent"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Thêm mốc
          </button>
        </div>

        {wedding.love_stories.map((story, idx) => (
          <div
            key={story.id || idx}
            className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-primary">
                Mốc kỷ niệm #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...wedding,
                    love_stories: wedding.love_stories.filter((_, i) => i !== idx),
                  })
                }
                className="text-rose-muted hover:text-red-600 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <FontTextInput
              label="Thời gian"
              value={story.date}
              onChange={(val) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], date: val };
                onChange({ ...wedding, love_stories: next });
              }}
              font={story.body_font || 'Be Vietnam Pro'}
              onFontChange={(fontName) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], body_font: fontName };
                onChange({ ...wedding, love_stories: next });
              }}
            />

            <FontTextInput
              label="Tiêu đề cột mốc"
              value={story.title}
              onChange={(val) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], title: val };
                onChange({ ...wedding, love_stories: next });
              }}
              font={story.title_font || 'Playfair Display'}
              onFontChange={(fontName) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], title_font: fontName };
                onChange({ ...wedding, love_stories: next });
              }}
            />

            <FontTextInput
              label="Nội dung kỷ niệm"
              multiline
              rows={2}
              value={story.description}
              onChange={(val) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], description: val };
                onChange({ ...wedding, love_stories: next });
              }}
              font={story.body_font || 'Be Vietnam Pro'}
              onFontChange={(fontName) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], body_font: fontName };
                onChange({ ...wedding, love_stories: next });
              }}
            />

            <ImageUploadField
              label="Ảnh kỷ niệm"
              value={story.image_url || ''}
              folder="stories"
              onChange={(url) => {
                const next = [...wedding.love_stories];
                next[idx] = { ...next[idx], image_url: url };
                onChange({ ...wedding, love_stories: next });
              }}
            />
          </div>
        ))}
      </div>
    );
  }

  if (blockKey === 'events') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-rose-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-rose-dark">
                Sự Kiện Cưới
              </h2>
              <p className="text-[11px] text-rose-muted">
                Lễ Vu Quy, Lễ Thành Hôn, Tiệc Cưới &amp; Google Maps
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onChange({
                ...wedding,
                events: [
                  ...wedding.events,
                  {
                    id: `ev-${Date.now()}`,
                    title: 'Tiệc Cưới Chung Vui',
                    date: wedding.wedding_date,
                    time: '18:00',
                    location: 'Trung Tâm Tiệc Cưới',
                    address: 'TP. Hồ Chí Minh',
                    map_url: '',
                    show_rsvp: true,
                    title_font: 'Playfair Display',
                    body_font: 'Be Vietnam Pro',
                  },
                ],
              })
            }
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-primary text-white hover:bg-rose-accent"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Thêm sự kiện
          </button>
        </div>

        {wedding.events.map((ev, idx) => (
          <div
            key={ev.id || idx}
            className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-primary">
                Sự kiện #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...wedding,
                    events: wedding.events.filter((_, i) => i !== idx),
                  })
                }
                className="text-rose-muted hover:text-red-600 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <FontTextInput
              label="Tên buổi lễ"
              value={ev.title}
              onChange={(val) => {
                const next = [...wedding.events];
                next[idx] = { ...next[idx], title: val };
                onChange({ ...wedding, events: next });
              }}
              font={ev.title_font || 'Playfair Display'}
              onFontChange={(fontName) => {
                const next = [...wedding.events];
                next[idx] = { ...next[idx], title_font: fontName };
                onChange({ ...wedding, events: next });
              }}
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-rose-dark mb-1">
                  Ngày
                </label>
                <input
                  type="date"
                  value={ev.date}
                  onChange={(e) => {
                    const next = [...wedding.events];
                    next[idx] = { ...next[idx], date: e.target.value };
                    onChange({ ...wedding, events: next });
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-rose-dark mb-1">
                  Giờ tổ chức
                </label>
                <input
                  type="text"
                  placeholder="VD: 18:00"
                  value={ev.time}
                  onChange={(e) => {
                    const next = [...wedding.events];
                    next[idx] = { ...next[idx], time: e.target.value };
                    onChange({ ...wedding, events: next });
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                />
              </div>
            </div>

            <FontTextInput
              label="Tên địa điểm"
              value={ev.location}
              onChange={(val) => {
                const next = [...wedding.events];
                next[idx] = { ...next[idx], location: val };
                onChange({ ...wedding, events: next });
              }}
              font={ev.body_font || 'Be Vietnam Pro'}
              onFontChange={(fontName) => {
                const next = [...wedding.events];
                next[idx] = { ...next[idx], body_font: fontName };
                onChange({ ...wedding, events: next });
              }}
            />

            <FontTextInput
              label="Địa chỉ chi tiết"
              value={ev.address}
              onChange={(val) => {
                const next = [...wedding.events];
                next[idx] = { ...next[idx], address: val };
                onChange({ ...wedding, events: next });
              }}
              font={ev.body_font || 'Be Vietnam Pro'}
              onFontChange={(fontName) => {
                const next = [...wedding.events];
                next[idx] = { ...next[idx], body_font: fontName };
                onChange({ ...wedding, events: next });
              }}
            />

            <div>
              <label className="block text-xs font-semibold text-rose-dark mb-1">
                Link Google Maps
              </label>
              <input
                type="text"
                placeholder="Để trống để tự tìm theo địa chỉ"
                value={ev.map_url || ''}
                onChange={(e) => {
                  const next = [...wedding.events];
                  next[idx] = { ...next[idx], map_url: e.target.value };
                  onChange({ ...wedding, events: next });
                }}
                className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
              />
            </div>

            <label className="flex items-center justify-between pt-1 cursor-pointer">
              <span className="text-xs font-medium text-rose-dark">
                Hiện nút Xác nhận tham dự (RSVP)
              </span>
              <input
                type="checkbox"
                checked={ev.show_rsvp !== false}
                onChange={(e) => {
                  const next = [...wedding.events];
                  next[idx] = { ...next[idx], show_rsvp: e.target.checked };
                  onChange({ ...wedding, events: next });
                }}
                className="w-4 h-4 accent-rose-primary rounded"
              />
            </label>
          </div>
        ))}
      </div>
    );
  }

  if (blockKey === 'gallery_video') {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-rose-border pb-3">
          <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
            <Images className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold text-rose-dark">
              Album Ảnh &amp; Video
            </h2>
            <p className="text-[11px] text-rose-muted">
              Upload nhiều ảnh cưới &amp; nhúng Video YouTube
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-rose-dark mb-1">
            Link Video YouTube cưới (nếu có)
          </label>
          <input
            type="text"
            placeholder="https://www.youtube.com/watch?v=..."
            value={wedding.youtube_url || ''}
            onChange={(e) => onChange({ ...wedding, youtube_url: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-rose-border text-xs outline-none focus:border-rose-primary"
          />
        </div>

        <div className="p-4 rounded-2xl bg-rose-surface/60 border border-dashed border-rose-primary/50 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-rose-dark">
              Album ảnh cưới ({wedding.gallery_images.length} ảnh)
            </span>
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleMultiGalleryUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingGallery}
              onClick={() => galleryInputRef.current?.click()}
              className="inline-flex items-center px-3.5 py-2 rounded-full text-xs font-semibold bg-rose-primary text-white hover:bg-rose-accent shadow-sm disabled:opacity-50"
            >
              {uploadingGallery ? (
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5 mr-1.5" />
              )}
              Tải nhiều ảnh
            </button>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newGalleryUrl}
              onChange={(e) => setNewGalleryUrl(e.target.value)}
              placeholder="Hoặc dán URL ảnh cưới vào đây..."
              className="flex-1 px-3 py-2 rounded-xl border border-rose-border text-xs bg-white outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!newGalleryUrl.trim()) return;
                onChange({
                  ...wedding,
                  gallery_images: [...wedding.gallery_images, newGalleryUrl.trim()],
                });
                setNewGalleryUrl('');
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-rose-primary border border-rose-border hover:bg-rose-surface"
            >
              Thêm
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {wedding.gallery_images.map((img, idx) => (
            <div
              key={idx}
              className="relative aspect-[3/4] rounded-xl overflow-hidden border border-rose-border group"
            >
              <img
                src={img}
                alt={`Gallery ${idx}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...wedding,
                    gallery_images: wedding.gallery_images.filter((_, i) => i !== idx),
                  })
                }
                className="absolute top-1.5 right-1.5 p-1 rounded-full bg-red-600 text-white opacity-90 hover:opacity-100 shadow"
                title="Xóa ảnh"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // gift_qr
  const giftThankStyle = getStyle('gift_thank_note', 'Be Vietnam Pro');
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-rose-border pb-3">
        <div className="w-8 h-8 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center">
          <QrCode className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-serif text-lg font-bold text-rose-dark">
            Mừng Cưới QR Code
          </h2>
          <p className="text-[11px] text-rose-muted">
            Thông tin ngân hàng, ảnh QR &amp; lời nhắn cảm ơn
          </p>
        </div>
      </div>

      <FontTextInput
        label="Lời nhắn gửi khách tại Hộp mừng cưới"
        multiline
        rows={2}
        value={
          wedding.bank_info?.thank_you_note ||
          'Sự hiện diện và tình cảm của Quý Khách là món quà vô giá đối với gia đình chúng mình!'
        }
        onChange={(val) => {
          const prevBank = wedding.bank_info || {
            groom: { bank: '', account_no: '', account_name: '', qr_url: '' },
            bride: { bank: '', account_no: '', account_name: '', qr_url: '' },
          };
          onChange({
            ...wedding,
            bank_info: { ...prevBank, thank_you_note: val },
          });
        }}
        font={giftThankStyle.font}
        onFontChange={(fontName) => setStyle('gift_thank_note', { font: fontName })}
      />

      {(['groom', 'bride'] as const).map((side) => {
        const title =
          side === 'groom'
            ? 'Tài khoản mừng cưới Chú rể'
            : 'Tài khoản mừng cưới Cô dâu';
        const current = wedding.bank_info?.[side] || {
          bank: '',
          account_no: '',
          account_name: '',
          qr_url: '',
        };

        const updateSide = (patch: Partial<typeof current>) => {
          const prevBank = wedding.bank_info || {
            groom: { bank: '', account_no: '', account_name: '', qr_url: '' },
            bride: { bank: '', account_no: '', account_name: '', qr_url: '' },
          };
          onChange({
            ...wedding,
            bank_info: {
              ...prevBank,
              [side]: { ...current, ...patch },
            },
          });
        };

        return (
          <div
            key={side}
            className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3"
          >
            <h4 className="font-serif text-sm font-bold text-rose-primary">
              {title}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="Tên ngân hàng (VD: Vietcombank)"
                value={current.bank}
                onChange={(e) => updateSide({ bank: e.target.value })}
                className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
              />
              <input
                type="text"
                placeholder="Số tài khoản"
                value={current.account_no}
                onChange={(e) => updateSide({ account_no: e.target.value })}
                className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white font-mono"
              />
            </div>
            <FontTextInput
              label="Tên chủ tài khoản"
              value={current.account_name}
              onChange={(val) => updateSide({ account_name: val })}
              font={getStyle('bank_account_font', 'Be Vietnam Pro').font}
              onFontChange={(fontName) =>
                setStyle('bank_account_font', { font: fontName })
              }
            />
            <ImageUploadField
              label="Ảnh QR Ngân hàng"
              value={current.qr_url || ''}
              folder="qr"
              onChange={(url) => updateSide({ qr_url: url })}
            />
          </div>
        );
      })}
    </div>
  );
};
