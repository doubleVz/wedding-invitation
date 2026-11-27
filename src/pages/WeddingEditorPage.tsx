import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Eye,
  Heart,
  Calendar,
  Images,
  QrCode,
  Palette,
  FileText,
  Plus,
  Trash2,
  Smartphone,
  Monitor,
  CheckCircle2,
  Wand2,
  Upload,
  Loader2,
  Music,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { SEED_TEMPLATES } from '../lib/seedData';
import {
  generateSlug,
  getWeddingById,
  saveWedding,
  uploadWeddingMedia,
} from '../lib/weddingService';
import { Wedding } from '../types/database';
import { WeddingThemeRenderer } from '../wedding-themes/themeConfig';
import { ImageUploadField } from '../components/editor/ImageUploadField';

type EditorTab = 'basic' | 'stories' | 'events' | 'gallery' | 'gift' | 'theme';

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

export const WeddingEditorPage: React.FC = () => {
  const { id = 'new' } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const templateParam = searchParams.get('template') || undefined;
  const navigate = useNavigate();
  const { user, openAuthModal } = useAuth();

  const [wedding, setWedding] = useState<Wedding | null>(null);
  const [activeTab, setActiveTab] = useState<EditorTab>('basic');
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit');
  const [previewMode, setPreviewMode] = useState<'mobile' | 'desktop'>('mobile');
  const [previewGuestName, setPreviewGuestName] = useState('Anh Minh Hoàng');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;
    getWeddingById(id, user?.id, templateParam).then((loaded) => {
      if (active) setWedding(loaded);
    });
    return () => {
      active = false;
    };
  }, [id, user?.id, templateParam]);

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-rose-dark">
          Đăng nhập để sử dụng Trình chỉnh sửa thiệp
        </h2>
        <button
          type="button"
          onClick={() => openAuthModal()}
          className="px-6 py-3 rounded-full text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow"
        >
          Đăng nhập ngay
        </button>
      </div>
    );
  }

  if (!wedding) {
    return (
      <div className="py-24 text-center text-sm text-rose-muted">
        Đang khởi tạo Studio chỉnh sửa thiệp...
      </div>
    );
  }

  const handleSave = async () => {
    setSaving(true);
    setSaveSuccess(false);
    try {
      const saved = await saveWedding(wedding, user.id);
      setWedding(saved);
      setSaveSuccess(true);
      if (id === 'new' && saved.id) {
        navigate(`/chinh-sua/${saved.id}`, { replace: true });
      }
      setTimeout(() => setSaveSuccess(false), 2500);
    } finally {
      setSaving(false);
    }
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
      setWedding((prev) =>
        prev
          ? { ...prev, gallery_images: [...prev.gallery_images, ...urls] }
          : prev
      );
    } finally {
      setUploadingGallery(false);
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  };

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ReactNode }> = [
    { id: 'basic', label: 'Thông tin cơ bản', icon: <FileText className="w-3.5 h-3.5" /> },
    { id: 'stories', label: 'Câu chuyện', icon: <Heart className="w-3.5 h-3.5" /> },
    { id: 'events', label: 'Sự kiện cưới', icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: 'gallery', label: 'Album & Video', icon: <Images className="w-3.5 h-3.5" /> },
    { id: 'gift', label: 'Mừng cưới QR', icon: <QrCode className="w-3.5 h-3.5" /> },
    { id: 'theme', label: 'Giao diện', icon: <Palette className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="min-h-[calc(100vh-80px)] bg-rose-bg flex flex-col">
      {/* Studio Top Bar */}
      <div className="bg-white border-b border-rose-border px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-20 z-30 shadow-sm">
        <div className="flex items-center space-x-3">
          <Link
            to="/quan-ly"
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-rose-muted hover:text-rose-primary hover:bg-rose-surface transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Quản lý
          </Link>
          <div className="h-5 w-px bg-rose-border hidden sm:block" />
          <div>
            <h1 className="font-serif text-base sm:text-lg font-bold text-rose-dark">
              Studio: {wedding.groom_name} &amp; {wedding.bride_name}
            </h1>
            <p className="text-[11px] text-rose-muted hidden sm:block">
              Đường dẫn: /#/thiep/{wedding.slug} • Mẫu {wedding.template_code}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          {saveSuccess && (
            <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Đã lưu!
            </span>
          )}

          <Link
            to={`/thiep/${wedding.slug}?to=${encodeURIComponent(previewGuestName)}`}
            target="_blank"
            className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 border border-rose-border transition-colors"
          >
            <Eye className="w-3.5 h-3.5 mr-1.5" />
            Xem trang thật
          </Link>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4 mr-1.5" />
            {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
          </button>
        </div>
      </div>

      {/* Mobile Edit / Live Preview Switcher */}
      <div className="lg:hidden px-4 pt-4">
        <div className="flex p-1 bg-white rounded-2xl border border-rose-border shadow-sm">
          <button
            type="button"
            onClick={() => setMobilePane('edit')}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
              mobilePane === 'edit'
                ? 'bg-rose-primary text-white shadow-sm'
                : 'text-rose-muted'
            }`}
          >
            Nhập thông tin
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('preview')}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
              mobilePane === 'preview'
                ? 'bg-rose-primary text-white shadow-sm'
                : 'text-rose-muted'
            }`}
          >
            Xem Live Preview
          </button>
        </div>
      </div>

      {/* Split Screen Studio: Left Form + Right Live Preview */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Form Controls across 6 tabs */}
        <div
          className={`lg:col-span-6 bg-white rounded-3xl border border-rose-border shadow-romantic overflow-hidden ${
            mobilePane === 'edit' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* 6 Section Tabs */}
          <div className="flex overflow-x-auto no-scrollbar border-b border-rose-border bg-rose-surface/40 p-2 gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-rose-primary shadow-sm border border-rose-border'
                    : 'text-rose-muted hover:text-rose-dark'
                }`}
              >
                <span className="mr-1.5">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Panel Content */}
          <div className="p-4 sm:p-6 space-y-5 lg:max-h-[75vh] lg:overflow-y-auto">
            {/* TAB 1: THÔNG TIN CƠ BẢN */}
            {activeTab === 'basic' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rose-dark mb-1">
                      Tên Chú rể (ngắn gọn)
                    </label>
                    <input
                      type="text"
                      value={wedding.groom_name}
                      onChange={(e) =>
                        setWedding({ ...wedding, groom_name: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-rose-dark mb-1">
                      Tên Cô dâu (ngắn gọn)
                    </label>
                    <input
                      type="text"
                      value={wedding.bride_name}
                      onChange={(e) =>
                        setWedding({ ...wedding, bride_name: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
                    />
                  </div>
                </div>

                {/* Slug & Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rose-dark mb-1">
                      Đường dẫn thiệp (Slug)
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={wedding.slug}
                        onChange={(e) =>
                          setWedding({ ...wedding, slug: e.target.value })
                        }
                        className="flex-1 px-3 py-2 rounded-xl border border-rose-border text-xs font-mono outline-none focus:border-rose-primary"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setWedding({
                            ...wedding,
                            slug: generateSlug(
                              wedding.groom_name,
                              wedding.bride_name
                            ),
                          })
                        }
                        className="px-2.5 py-2 rounded-xl bg-rose-surface text-rose-primary border border-rose-cherry hover:bg-rose-cherry/40 text-xs font-semibold"
                        title="Tạo slug tự động từ tên"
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
                        setWedding({ ...wedding, wedding_date: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
                    />
                  </div>
                </div>

                <ImageUploadField
                  label="Ảnh bìa Hero trang thiệp"
                  value={wedding.cover_image_url}
                  folder="covers"
                  onChange={(url) =>
                    setWedding({ ...wedding, cover_image_url: url })
                  }
                />

                <div>
                  <label className="block text-xs font-semibold text-rose-dark mb-1">
                    Lời ngỏ chào mừng khách mời
                  </label>
                  <textarea
                    rows={3}
                    value={wedding.opening_message || ''}
                    onChange={(e) =>
                      setWedding({ ...wedding, opening_message: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
                  />
                </div>

                {/* Groom & Bride Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-rose-border">
                  <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3">
                    <h4 className="font-serif text-sm font-bold text-rose-primary">
                      Thông tin Chú rể &amp; Nhà trai
                    </h4>
                    <input
                      type="text"
                      placeholder="Họ tên đầy đủ Chú rể"
                      value={wedding.groom_info.full_name}
                      onChange={(e) =>
                        setWedding({
                          ...wedding,
                          groom_info: {
                            ...wedding.groom_info,
                            full_name: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Họ tên Bố (Nhà trai)"
                      value={wedding.groom_info.father || ''}
                      onChange={(e) =>
                        setWedding({
                          ...wedding,
                          groom_info: {
                            ...wedding.groom_info,
                            father: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Họ tên Mẹ (Nhà trai)"
                      value={wedding.groom_info.mother || ''}
                      onChange={(e) =>
                        setWedding({
                          ...wedding,
                          groom_info: {
                            ...wedding.groom_info,
                            mother: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                    <ImageUploadField
                      label="Ảnh đại diện Chú rể"
                      value={wedding.groom_info.avatar_url || ''}
                      folder="avatars"
                      onChange={(url) =>
                        setWedding({
                          ...wedding,
                          groom_info: { ...wedding.groom_info, avatar_url: url },
                        })
                      }
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3">
                    <h4 className="font-serif text-sm font-bold text-rose-primary">
                      Thông tin Cô dâu &amp; Nhà gái
                    </h4>
                    <input
                      type="text"
                      placeholder="Họ tên đầy đủ Cô dâu"
                      value={wedding.bride_info.full_name}
                      onChange={(e) =>
                        setWedding({
                          ...wedding,
                          bride_info: {
                            ...wedding.bride_info,
                            full_name: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Họ tên Bố (Nhà gái)"
                      value={wedding.bride_info.father || ''}
                      onChange={(e) =>
                        setWedding({
                          ...wedding,
                          bride_info: {
                            ...wedding.bride_info,
                            father: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Họ tên Mẹ (Nhà gái)"
                      value={wedding.bride_info.mother || ''}
                      onChange={(e) =>
                        setWedding({
                          ...wedding,
                          bride_info: {
                            ...wedding.bride_info,
                            mother: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                    <ImageUploadField
                      label="Ảnh đại diện Cô dâu"
                      value={wedding.bride_info.avatar_url || ''}
                      folder="avatars"
                      onChange={(url) =>
                        setWedding({
                          ...wedding,
                          bride_info: { ...wedding.bride_info, avatar_url: url },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CÂU CHUYỆN TÌNH YÊU */}
            {activeTab === 'stories' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-rose-muted">
                    Thêm các cột mốc kỷ niệm để hiển thị trên Timeline tình yêu
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setWedding({
                        ...wedding,
                        love_stories: [
                          ...wedding.love_stories,
                          {
                            date: '14/02/2026',
                            title: 'Cột mốc mới',
                            description: 'Khoảnh khắc đáng nhớ của hai chúng mình...',
                            image_url:
                              'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-primary text-white hover:bg-rose-accent"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    Thêm cột mốc
                  </button>
                </div>

                {wedding.love_stories.map((story, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-primary">
                        Mốc kỷ niệm #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setWedding({
                            ...wedding,
                            love_stories: wedding.love_stories.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="text-rose-muted hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Thời gian (VD: 14/02/2021)"
                        value={story.date}
                        onChange={(e) => {
                          const next = [...wedding.love_stories];
                          next[idx] = { ...next[idx], date: e.target.value };
                          setWedding({ ...wedding, love_stories: next });
                        }}
                        className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Tiêu đề cột mốc"
                        value={story.title}
                        onChange={(e) => {
                          const next = [...wedding.love_stories];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setWedding({ ...wedding, love_stories: next });
                        }}
                        className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                      />
                    </div>

                    <textarea
                      rows={2}
                      placeholder="Mô tả kỷ niệm..."
                      value={story.description}
                      onChange={(e) => {
                        const next = [...wedding.love_stories];
                        next[idx] = {
                          ...next[idx],
                          description: e.target.value,
                        };
                        setWedding({ ...wedding, love_stories: next });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />

                    <ImageUploadField
                      label="Ảnh kỷ niệm"
                      value={story.image_url || ''}
                      folder="stories"
                      onChange={(url) => {
                        const next = [...wedding.love_stories];
                        next[idx] = { ...next[idx], image_url: url };
                        setWedding({ ...wedding, love_stories: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: SỰ KIỆN CƯỚI */}
            {activeTab === 'events' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-rose-muted">
                    Quản lý Lễ Vu Quy, Lễ Thành Hôn và Tiệc Cưới
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setWedding({
                        ...wedding,
                        events: [
                          ...wedding.events,
                          {
                            title: 'Tiệc Cưới Mới',
                            date: wedding.wedding_date,
                            time: '18:00',
                            location: 'Trung Tâm Tiệc Cưới',
                            address: 'TP. Hồ Chí Minh',
                            map_url: '',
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
                    key={idx}
                    className="p-4 rounded-2xl bg-rose-bg border border-rose-border space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-primary">
                        Sự kiện #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setWedding({
                            ...wedding,
                            events: wedding.events.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-rose-muted hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <input
                      type="text"
                      placeholder="Tên buổi lễ (VD: Lễ Thành Hôn)"
                      value={ev.title}
                      onChange={(e) => {
                        const next = [...wedding.events];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setWedding({ ...wedding, events: next });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white font-semibold"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="date"
                        value={ev.date}
                        onChange={(e) => {
                          const next = [...wedding.events];
                          next[idx] = { ...next[idx], date: e.target.value };
                          setWedding({ ...wedding, events: next });
                        }}
                        className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Giờ (VD: 18:00)"
                        value={ev.time}
                        onChange={(e) => {
                          const next = [...wedding.events];
                          next[idx] = { ...next[idx], time: e.target.value };
                          setWedding({ ...wedding, events: next });
                        }}
                        className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                      />
                    </div>

                    <input
                      type="text"
                      placeholder="Tên địa điểm (VD: White Palace)"
                      value={ev.location}
                      onChange={(e) => {
                        const next = [...wedding.events];
                        next[idx] = { ...next[idx], location: e.target.value };
                        setWedding({ ...wedding, events: next });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />

                    <input
                      type="text"
                      placeholder="Địa chỉ chi tiết"
                      value={ev.address}
                      onChange={(e) => {
                        const next = [...wedding.events];
                        next[idx] = { ...next[idx], address: e.target.value };
                        setWedding({ ...wedding, events: next });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />

                    <input
                      type="text"
                      placeholder="Link Google Maps (để trống để tự tìm theo địa chỉ)"
                      value={ev.map_url || ''}
                      onChange={(e) => {
                        const next = [...wedding.events];
                        next[idx] = { ...next[idx], map_url: e.target.value };
                        setWedding({ ...wedding, events: next });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: ALBUM ẢNH & VIDEO */}
            {activeTab === 'gallery' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-rose-dark mb-1">
                    Link Video YouTube cưới (nếu có)
                  </label>
                  <input
                    type="text"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={wedding.youtube_url || ''}
                    onChange={(e) =>
                      setWedding({ ...wedding, youtube_url: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-rose-border text-xs outline-none focus:border-rose-primary"
                  />
                </div>

                {/* Upload Multiple Photos to Supabase Storage */}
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
                      Tải nhiều ảnh lên Storage
                    </button>
                  </div>

                  {/* Or paste URL */}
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
                        setWedding({
                          ...wedding,
                          gallery_images: [
                            ...wedding.gallery_images,
                            newGalleryUrl.trim(),
                          ],
                        });
                        setNewGalleryUrl('');
                      }}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-rose-primary border border-rose-border hover:bg-rose-surface"
                    >
                      Thêm
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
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
                          setWedding({
                            ...wedding,
                            gallery_images: wedding.gallery_images.filter(
                              (_, i) => i !== idx
                            ),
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
            )}

            {/* TAB 5: HỘP MỪNG CƯỚI QR */}
            {activeTab === 'gift' && (
              <div className="space-y-5">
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
                    setWedding({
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
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                          onChange={(e) =>
                            updateSide({ account_no: e.target.value })
                          }
                          className="px-3 py-2 rounded-xl border border-rose-border text-xs bg-white font-mono"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Tên chủ tài khoản (VD: NGUYEN QUOC VIET)"
                        value={current.account_name}
                        onChange={(e) =>
                          updateSide({ account_name: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white"
                      />
                      <ImageUploadField
                        label="Ảnh QR Ngân hàng (Tải lên hoặc dán URL)"
                        value={current.qr_url || ''}
                        folder="qr"
                        onChange={(url) => updateSide({ qr_url: url })}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 6: GIAO DIỆN & HIỆU ỨNG */}
            {activeTab === 'theme' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-rose-dark mb-2">
                    Chọn mẫu giao diện thiệp cưới
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {SEED_TEMPLATES.map((tpl) => {
                      const active = wedding.template_code === tpl.code;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() =>
                            setWedding({ ...wedding, template_code: tpl.code })
                          }
                          className={`p-2.5 rounded-2xl border text-left flex items-center space-x-2.5 transition-all ${
                            active
                              ? 'border-rose-primary bg-rose-surface shadow-sm'
                              : 'border-rose-border bg-white hover:bg-rose-bg'
                          }`}
                        >
                          <img
                            src={tpl.preview_image_url}
                            alt={tpl.name}
                            className="w-10 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-rose-primary">
                              {tpl.code} ({tpl.tier.toUpperCase()})
                            </p>
                            <p className="text-xs font-semibold text-rose-dark truncate">
                              {tpl.name}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Background Music Selection */}
                <div className="space-y-2 pt-2 border-t border-rose-border">
                  <label className="block text-xs font-semibold text-rose-dark flex items-center">
                    <Music className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
                    Nhạc nền thiệp cưới
                  </label>
                  <select
                    value={wedding.music_url || ''}
                    onChange={(e) =>
                      setWedding({ ...wedding, music_url: e.target.value })
                    }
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
                    placeholder="Hoặc dán link file MP3 riêng của bạn..."
                    value={wedding.music_url || ''}
                    onChange={(e) =>
                      setWedding({ ...wedding, music_url: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-rose-border text-xs bg-white outline-none"
                  />
                </div>

                {/* Feature Toggles */}
                <div className="space-y-2.5 pt-2 border-t border-rose-border">
                  {[
                    {
                      label: 'Hiển thị Hộp mừng cưới QR Code',
                      checked: wedding.settings.show_gift_box,
                      onChange: (val: boolean) =>
                        setWedding({
                          ...wedding,
                          settings: { ...wedding.settings, show_gift_box: val },
                        }),
                    },
                    {
                      label: 'Hiển thị Sổ lưu bút lời chúc',
                      checked: wedding.settings.show_guestbook,
                      onChange: (val: boolean) =>
                        setWedding({
                          ...wedding,
                          settings: { ...wedding.settings, show_guestbook: val },
                        }),
                    },
                    {
                      label: 'Bật hiệu ứng cánh hoa hồng rơi',
                      checked: wedding.settings.petal_effect,
                      onChange: (val: boolean) =>
                        setWedding({
                          ...wedding,
                          settings: { ...wedding.settings, petal_effect: val },
                        }),
                    },
                    {
                      label: 'Xuất bản thiệp cưới (Cho phép khách truy cập link)',
                      checked: wedding.is_published,
                      onChange: (val: boolean) =>
                        setWedding({ ...wedding, is_published: val }),
                    },
                    {
                      label: 'Hiển thị công khai trong mục Cặp đôi đã tạo',
                      checked: wedding.is_public_showcase,
                      onChange: (val: boolean) =>
                        setWedding({ ...wedding, is_public_showcase: val }),
                    },
                  ].map((toggle, i) => (
                    <label
                      key={i}
                      className="flex items-center justify-between p-3 rounded-xl bg-rose-bg border border-rose-border cursor-pointer"
                    >
                      <span className="text-xs font-medium text-rose-dark">
                        {toggle.label}
                      </span>
                      <input
                        type="checkbox"
                        checked={toggle.checked}
                        onChange={(e) => toggle.onChange(e.target.checked)}
                        className="w-4 h-4 accent-rose-primary rounded"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time Live Preview */}
        <div
          className={`lg:col-span-6 space-y-3 ${
            mobilePane === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Preview Controls Bar */}
          <div className="bg-white rounded-2xl p-3 border border-rose-border shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-1 bg-rose-surface p-1 rounded-xl border border-rose-border">
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  previewMode === 'mobile'
                    ? 'bg-white text-rose-primary shadow-sm'
                    : 'text-rose-muted'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 mr-1" />
                Mobile
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  previewMode === 'desktop'
                    ? 'bg-white text-rose-primary shadow-sm'
                    : 'text-rose-muted'
                }`}
              >
                <Monitor className="w-3.5 h-3.5 mr-1" />
                Desktop
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[11px] text-rose-muted">Thử tên khách (?to=):</span>
              <input
                type="text"
                value={previewGuestName}
                onChange={(e) => setPreviewGuestName(e.target.value)}
                className="w-36 px-2.5 py-1 rounded-lg border border-rose-border text-xs outline-none focus:border-rose-primary"
              />
            </div>
          </div>

          {/* Live Rendered Wedding Preview Container */}
          <div className="bg-rose-surface/50 rounded-3xl p-4 border border-rose-border flex justify-center">
            <div
              className={`bg-white overflow-y-auto shadow-2xl transition-all duration-300 ${
                previewMode === 'mobile'
                  ? 'w-full max-w-[390px] h-[72vh] rounded-[36px] border-[8px] border-rose-dark/90'
                  : 'w-full h-[72vh] rounded-2xl border border-rose-border'
              }`}
            >
              <WeddingThemeRenderer
                wedding={wedding}
                guestName={previewGuestName || 'Quý Khách'}
                onOpenRsvp={() => {}}
                onScrollToGift={() => {}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
