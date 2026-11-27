import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Eye,
  Smartphone,
  Monitor,
  CheckCircle2,
  DoorOpen,
  Send,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getWeddingById, saveWedding } from '../lib/weddingService';
import {
  CustomBlock,
  CustomBlockType,
  FixedBlocksVisibility,
  Wedding,
} from '../types/database';
import { WeddingThemeRenderer } from '../wedding-themes/themeConfig';
import {
  EditorTreeSidebar,
  FixedBlockKey,
  SelectedEditorNode,
} from '../components/editor/EditorTreeSidebar';
import { GateEditorForm } from '../components/editor/GateEditorForm';
import { FixedBlocksForm } from '../components/editor/FixedBlocksForm';
import { CustomBlockForm } from '../components/editor/CustomBlockForm';
import { GlobalThemeForm } from '../components/editor/GlobalThemeForm';
import { GlobalEffectsLayer } from '../components/common/GlobalEffectsLayer';
import { InvitationGate } from '../components/common/InvitationGate';

function createDefaultCustomBlock(type: CustomBlockType): CustomBlock {
  const id = `blk-${Date.now()}`;
  if (type === 'dresscode') {
    return {
      id,
      type,
      menu_title: 'Dresscode',
      heading: 'Quy Định Trang Phục',
      content:
        'Để những bức ảnh kỷ niệm thêm phần hài hòa, chúng mình gợi ý Quý Khách diện trang phục theo các tông màu dưới đây:',
      heading_font: 'Playfair Display',
      content_font: 'Be Vietnam Pro',
      extra_items: [
        { label: 'Hồng Pastel', color: '#FBCFE8' },
        { label: 'Trắng Kem', color: '#FFF9FA' },
        { label: 'Vàng Champagne', color: '#FDE68A' },
      ],
    };
  }
  if (type === 'timeline') {
    return {
      id,
      type,
      menu_title: 'Lịch trình',
      heading: 'Lịch Trình Ngày Cưới',
      content: 'Cùng điểm qua các khung giờ chính trong buổi lễ trọng đại:',
      heading_font: 'Playfair Display',
      content_font: 'Be Vietnam Pro',
      extra_items: [
        { time: '17:30', label: 'Đón khách & Chụp ảnh lưu niệm' },
        { time: '18:30', label: 'Nghi thức Lễ Thành Hôn' },
        { time: '19:00', label: 'Khai tiệc & Chung vui âm nhạc' },
        { time: '20:30', label: 'Tung hoa cưới & Minigame' },
      ],
    };
  }
  if (type === 'thank_you') {
    return {
      id,
      type,
      menu_title: 'Lời cảm ơn',
      heading: 'Lời Tri Ân Sâu Sắc',
      content:
        'Sự hiện diện và những lời chúc phúc tốt đẹp của Quý Khách là niềm vinh hạnh to lớn, góp phần làm nên ngày vui trọn vẹn của hai gia đình!',
      heading_font: 'Dancing Script',
      content_font: 'Lora',
    };
  }
  return {
    id,
    type: 'custom',
    menu_title: 'Khối mới',
    heading: 'Tiêu Đề Khối Tự Do',
    content: 'Nhập nội dung bạn muốn chia sẻ thêm cùng khách mời tại đây...',
    heading_font: 'Playfair Display',
    content_font: 'Be Vietnam Pro',
  };
}

export const WeddingEditorPage: React.FC = () => {
  const { id = 'new' } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const templateParam = searchParams.get('template') || undefined;
  const navigate = useNavigate();
  const { user, goToCreateWedding } = useAuth();

  const [wedding, setWedding] = useState<Wedding | null>(null);
  const [selectedNode, setSelectedNode] = useState<SelectedEditorNode>({
    kind: 'fixed',
    key: 'basic_info',
  });
  const [mobilePane, setMobilePane] = useState<'tree' | 'edit' | 'preview'>('edit');
  const [previewMode, setPreviewMode] = useState<'mobile' | 'desktop'>('mobile');
  const [previewGuestName, setPreviewGuestName] = useState('Anh Minh Hoàng');
  const [showGatePreview, setShowGatePreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const previewScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    const targetId = id || 'new';
    getWeddingById(targetId, user?.id, templateParam).then((loaded) => {
      if (active) setWedding(loaded);
    });
    return () => {
      active = false;
    };
  }, [id, user?.id, templateParam]);

  // Auto-scroll Live Preview smoothly to selected section
  const handleSelectNode = (node: SelectedEditorNode) => {
    setSelectedNode(node);
    if (node.kind === 'gate') {
      setShowGatePreview(true);
      return;
    }
    setShowGatePreview(false);

    if (window.innerWidth < 1024) {
      setMobilePane('edit');
    }

    setTimeout(() => {
      const container = previewScrollRef.current;
      if (!container) return;
      const targetId =
        node.kind === 'fixed'
          ? `section-${node.key}`
          : node.kind === 'custom'
          ? `section-custom-${node.id}`
          : '';
      if (!targetId) return;
      const el = container.querySelector(`#${targetId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-rose-dark">
          Vui lòng đăng nhập để sử dụng Trình tạo &amp; chỉnh sửa thiệp
        </h2>
        <button
          type="button"
          onClick={() => void goToCreateWedding(templateParam)}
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
        Đang khởi tạo Studio thiết kế thiệp cưới...
      </div>
    );
  }

  const fixedVisibility: FixedBlocksVisibility = wedding.settings
    ?.fixed_blocks_visibility || {
    basic_info: true,
    love_story: true,
    events: true,
    gallery_video: true,
    gift_qr: true,
  };

  const handleToggleFixedVisibility = (key: FixedBlockKey) => {
    const nextVis = { ...fixedVisibility, [key]: !fixedVisibility[key] };
    setWedding({
      ...wedding,
      settings: {
        ...wedding.settings,
        fixed_blocks_visibility: nextVis,
        show_gift_box: key === 'gift_qr' ? nextVis.gift_qr : wedding.settings.show_gift_box,
      },
    });
  };

  const handleAddCustomBlock = (type: CustomBlockType) => {
    const created = createDefaultCustomBlock(type);
    const nextBlocks = [...(wedding.custom_blocks || []), created];
    setWedding({ ...wedding, custom_blocks: nextBlocks });
    setSelectedNode({ kind: 'custom', id: created.id });
    setShowGatePreview(false);
    if (window.innerWidth < 1024) {
      setMobilePane('edit');
    }
  };

  const handleDeleteCustomBlock = (blockId: string) => {
    const nextBlocks = (wedding.custom_blocks || []).filter(
      (b) => b.id !== blockId
    );
    setWedding({ ...wedding, custom_blocks: nextBlocks });
    if (selectedNode.kind === 'custom' && selectedNode.id === blockId) {
      setSelectedNode({ kind: 'fixed', key: 'basic_info' });
    }
  };

  const handleSave = async (publishState: boolean) => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const payload: Wedding = { ...wedding, is_published: publishState };
      const saved = await saveWedding(payload, user.id);
      setWedding(saved);
      setSaveMessage(publishState ? 'Đã xuất bản!' : 'Đã lưu nháp!');
      if ((id === 'new' || !id) && saved.id) {
        navigate(`/chinh-sua/${saved.id}`, { replace: true });
      }
      setTimeout(() => setSaveMessage(null), 2600);
    } finally {
      setSaving(false);
    }
  };

  const activeCustomBlock =
    selectedNode.kind === 'custom'
      ? (wedding.custom_blocks || []).find((b) => b.id === selectedNode.id)
      : undefined;

  const activeGlobalEffect =
    wedding.settings?.global_effect ||
    (wedding.settings?.petal_effect ? 'petals' : 'none');

  return (
    <div className="min-h-[calc(100vh-80px)] bg-rose-bg flex flex-col">
      {/* Studio Topbar */}
      <div className="bg-white border-b border-rose-border px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5 sticky top-20 z-30 shadow-sm">
        <div className="flex items-center space-x-2.5 min-w-0">
          <Link
            to="/quan-ly"
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-rose-muted hover:text-rose-primary hover:bg-rose-surface transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Quản lý
          </Link>

          <div className="hidden md:flex items-center bg-rose-bg border border-rose-border rounded-full px-3 py-1 text-xs">
            <span className="text-rose-muted mr-1">/#/thiep/</span>
            <input
              type="text"
              value={wedding.slug}
              onChange={(e) => setWedding({ ...wedding, slug: e.target.value })}
              className="bg-transparent font-mono font-semibold text-rose-primary outline-none w-40"
            />
          </div>
        </div>

        {/* Center Preview Controls */}
        <div className="hidden xl:flex items-center gap-2">
          <div className="flex items-center bg-rose-surface p-1 rounded-xl border border-rose-border">
            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                previewMode === 'mobile'
                  ? 'bg-white text-rose-primary shadow-sm'
                  : 'text-rose-muted'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 mr-1" />
              Điện thoại
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('desktop')}
              className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                previewMode === 'desktop'
                  ? 'bg-white text-rose-primary shadow-sm'
                  : 'text-rose-muted'
              }`}
            >
              <Monitor className="w-3.5 h-3.5 mr-1" />
              Máy tính
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowGatePreview(!showGatePreview)}
            className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              showGatePreview
                ? 'bg-rose-primary text-white border-rose-primary'
                : 'bg-rose-surface text-rose-primary border-rose-cherry hover:bg-rose-cherry/40'
            }`}
          >
            <DoorOpen className="w-3.5 h-3.5 mr-1" />
            {showGatePreview ? 'Đang xem Gate' : 'Xem thử Gate mở thiệp'}
          </button>
        </div>

        {/* Right Save & Publish Buttons */}
        <div className="flex items-center flex-wrap gap-2">
          {saveMessage && (
            <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              {saveMessage}
            </span>
          )}

          <Link
            to={`/thiep/${wedding.slug}?to=${encodeURIComponent(previewGuestName)}`}
            target="_blank"
            className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 border border-rose-border transition-colors"
          >
            <Eye className="w-3.5 h-3.5 mr-1" />
            <span className="hidden sm:inline">Xem thật</span>
          </Link>

          <button
            type="button"
            onClick={() => void handleSave(false)}
            disabled={saving}
            className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold text-rose-dark bg-white hover:bg-rose-surface border border-rose-border transition-colors disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 mr-1" />
            Lưu nháp
          </button>

          <button
            type="button"
            onClick={() => void handleSave(true)}
            disabled={saving}
            className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 transition-all disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5 mr-1" />
            {saving ? 'Đang lưu...' : 'Xuất bản thiệp'}
          </button>
        </div>
      </div>

      {/* Mobile 3-tab Pane Switcher */}
      <div className="lg:hidden px-4 pt-3">
        <div className="grid grid-cols-3 p-1 bg-white rounded-2xl border border-rose-border shadow-sm gap-1">
          {[
            { id: 'tree' as const, label: 'Cây sơ đồ' },
            { id: 'edit' as const, label: 'Nhập liệu' },
            { id: 'preview' as const, label: 'Live Preview' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMobilePane(item.id)}
              className={`py-2 rounded-xl text-xs font-semibold transition-all ${
                mobilePane === item.id
                  ? 'bg-rose-primary text-white shadow-sm'
                  : 'text-rose-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-COLUMN STUDIO WORKSPACE */}
      <div className="flex-1 max-w-[1680px] w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* CỘT 1 (TRÁI NGOÀI CÙNG): CÂY SƠ ĐỒ CÔNG CỤ 3 NHÁNH CHA */}
        <div
          className={`lg:col-span-3 xl:col-span-2 ${
            mobilePane === 'tree' ? 'block' : 'hidden lg:block'
          }`}
        >
          <EditorTreeSidebar
            selectedNode={selectedNode}
            onSelectNode={handleSelectNode}
            gateEnabled={wedding.gate_config?.enabled !== false}
            fixedVisibility={fixedVisibility}
            onToggleFixedVisibility={handleToggleFixedVisibility}
            customBlocks={wedding.custom_blocks || []}
            onAddCustomBlock={handleAddCustomBlock}
            onDeleteCustomBlock={handleDeleteCustomBlock}
          />
        </div>

        {/* CỘT 2 (GIỮA): FORM NHẬP LIỆU CHI TIẾT + BỘ CHỌN FONT */}
        <div
          className={`lg:col-span-4 xl:col-span-4 bg-white rounded-3xl border border-rose-border shadow-romantic p-4 sm:p-5 lg:max-h-[calc(100vh-165px)] lg:overflow-y-auto ${
            mobilePane === 'edit' ? 'block' : 'hidden lg:block'
          }`}
        >
          {selectedNode.kind === 'gate' && (
            <GateEditorForm
              wedding={wedding}
              onChange={(nextGate) =>
                setWedding({ ...wedding, gate_config: nextGate })
              }
              onTestGate={() => {
                setShowGatePreview(true);
                if (window.innerWidth < 1024) setMobilePane('preview');
              }}
            />
          )}

          {selectedNode.kind === 'fixed' && (
            <FixedBlocksForm
              blockKey={selectedNode.key}
              wedding={wedding}
              onChange={setWedding}
            />
          )}

          {selectedNode.kind === 'custom' && activeCustomBlock && (
            <CustomBlockForm
              block={activeCustomBlock}
              onChange={(updated) =>
                setWedding({
                  ...wedding,
                  custom_blocks: (wedding.custom_blocks || []).map((b) =>
                    b.id === updated.id ? updated : b
                  ),
                })
              }
              onDelete={() => handleDeleteCustomBlock(activeCustomBlock.id)}
            />
          )}

          {selectedNode.kind === 'global_theme' && (
            <GlobalThemeForm wedding={wedding} onChange={setWedding} />
          )}
        </div>

        {/* CỘT 3 (PHẢI): LIVE PREVIEW THỜI GIAN THỰC */}
        <div
          className={`lg:col-span-5 xl:col-span-6 space-y-3 ${
            mobilePane === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Preview Mini Toolbar */}
          <div className="bg-white rounded-2xl p-2.5 border border-rose-border shadow-sm flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-1 xl:hidden bg-rose-surface p-1 rounded-xl border border-rose-border">
              <button
                type="button"
                onClick={() => setPreviewMode('mobile')}
                className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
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
                className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  previewMode === 'desktop'
                    ? 'bg-white text-rose-primary shadow-sm'
                    : 'text-rose-muted'
                }`}
              >
                <Monitor className="w-3.5 h-3.5 mr-1" />
                Desktop
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowGatePreview(!showGatePreview)}
              className="xl:hidden inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-rose-surface text-rose-primary border border-rose-cherry"
            >
              <DoorOpen className="w-3.5 h-3.5 mr-1" />
              {showGatePreview ? 'Đóng Gate' : 'Thử Gate'}
            </button>

            <div className="flex items-center space-x-2 ml-auto">
              <span className="text-[11px] text-rose-muted">Thử tên khách (?to=):</span>
              <input
                type="text"
                value={previewGuestName}
                onChange={(e) => setPreviewGuestName(e.target.value)}
                className="w-36 px-2.5 py-1 rounded-lg border border-rose-border text-xs outline-none focus:border-rose-primary"
              />
            </div>
          </div>

          {/* Live Preview Canvas */}
          <div className="bg-rose-surface/55 rounded-3xl p-3 sm:p-4 border border-rose-border flex justify-center">
            <div
              ref={previewScrollRef}
              className={`bg-white overflow-y-auto shadow-2xl transition-all duration-300 relative ${
                previewMode === 'mobile'
                  ? 'w-full max-w-[390px] h-[74vh] rounded-[36px] border-[8px] border-rose-dark/90'
                  : 'w-full h-[74vh] rounded-2xl border border-rose-border'
              }`}
            >
              {/* Scoped Global Falling Effect */}
              <GlobalEffectsLayer effect={activeGlobalEffect} contained />

              {/* Scoped Gate Overlay Preview when toggled or editing Gate */}
              {showGatePreview && wedding.gate_config?.enabled !== false && (
                <InvitationGate
                  groomName={wedding.groom_name}
                  brideName={wedding.bride_name}
                  weddingDate={wedding.wedding_date}
                  defaultCoverUrl={wedding.cover_image_url}
                  guestName={previewGuestName || 'Quý Khách'}
                  gateConfig={wedding.gate_config}
                  defaultAccentColor={wedding.settings?.primary_color || '#E11D48'}
                  contained
                  onOpen={() => setShowGatePreview(false)}
                />
              )}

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
