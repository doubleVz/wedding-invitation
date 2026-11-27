import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  DoorOpen,
  FolderTree,
  Palette,
  Lock,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  FileText,
  Heart,
  Calendar,
  Images,
  QrCode,
  Sparkles,
  Shirt,
  Clock,
  MessageSquareHeart,
  LayoutList,
} from 'lucide-react';
import {
  CustomBlock,
  CustomBlockType,
  FixedBlocksVisibility,
} from '../../types/database';

export type FixedBlockKey =
  | 'basic_info'
  | 'love_story'
  | 'events'
  | 'gallery_video'
  | 'gift_qr';

export type SelectedEditorNode =
  | { kind: 'gate' }
  | { kind: 'fixed'; key: FixedBlockKey }
  | { kind: 'custom'; id: string }
  | { kind: 'global_theme' };

interface EditorTreeSidebarProps {
  selectedNode: SelectedEditorNode;
  onSelectNode: (node: SelectedEditorNode) => void;
  gateEnabled: boolean;
  fixedVisibility: FixedBlocksVisibility;
  onToggleFixedVisibility: (key: FixedBlockKey) => void;
  customBlocks: CustomBlock[];
  onAddCustomBlock: (type: CustomBlockType) => void;
  onDeleteCustomBlock: (id: string) => void;
}

export const EditorTreeSidebar: React.FC<EditorTreeSidebarProps> = ({
  selectedNode,
  onSelectNode,
  gateEnabled,
  fixedVisibility,
  onToggleFixedVisibility,
  customBlocks,
  onAddCustomBlock,
  onDeleteCustomBlock,
}) => {
  const [openBranches, setOpenBranches] = useState({
    gate: true,
    menu: true,
    theme: true,
  });
  const [showAddMenu, setShowAddMenu] = useState(false);

  const toggleBranch = (key: keyof typeof openBranches) => {
    setOpenBranches((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const fixedMenuItems: Array<{
    key: FixedBlockKey;
    label: string;
    icon: React.ReactNode;
  }> = [
    { key: 'basic_info', label: 'Thông tin cơ bản', icon: <FileText className="w-3.5 h-3.5" /> },
    { key: 'love_story', label: 'Câu chuyện', icon: <Heart className="w-3.5 h-3.5" /> },
    { key: 'events', label: 'Sự kiện cưới', icon: <Calendar className="w-3.5 h-3.5" /> },
    { key: 'gallery_video', label: 'Album và Video', icon: <Images className="w-3.5 h-3.5" /> },
    { key: 'gift_qr', label: 'Mừng cưới QR', icon: <QrCode className="w-3.5 h-3.5" /> },
  ];

  const customBlockOptions: Array<{
    type: CustomBlockType;
    label: string;
    icon: React.ReactNode;
  }> = [
    { type: 'dresscode', label: 'Quy định trang phục (Dresscode)', icon: <Shirt className="w-3.5 h-3.5" /> },
    { type: 'timeline', label: 'Lịch trình ngày cưới', icon: <Clock className="w-3.5 h-3.5" /> },
    { type: 'thank_you', label: 'Lời cảm ơn (Thank You)', icon: <MessageSquareHeart className="w-3.5 h-3.5" /> },
    { type: 'custom', label: 'Khối Tự do (Chữ & Ảnh)', icon: <LayoutList className="w-3.5 h-3.5" /> },
  ];

  const isSelected = (check: SelectedEditorNode): boolean => {
    if (check.kind !== selectedNode.kind) return false;
    if (check.kind === 'fixed' && selectedNode.kind === 'fixed') {
      return check.key === selectedNode.key;
    }
    if (check.kind === 'custom' && selectedNode.kind === 'custom') {
      return check.id === selectedNode.id;
    }
    return true;
  };

  return (
    <aside className="bg-white rounded-3xl border border-rose-border shadow-romantic p-3.5 space-y-2.5 lg:sticky lg:top-36">
      <div className="px-2 py-1 border-b border-rose-border/70 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-muted">
          Cây sơ đồ thiết kế
        </span>
        <Sparkles className="w-3.5 h-3.5 text-rose-primary" />
      </div>

      {/* CHA 1: PHẦN MỞ THIỆP (GATE) */}
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => toggleBranch('gate')}
          className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold text-rose-dark hover:bg-rose-surface/60 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            {openBranches.gate ? (
              <ChevronDown className="w-3.5 h-3.5 text-rose-muted" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-rose-muted" />
            )}
            <DoorOpen className="w-4 h-4 text-rose-primary" />
            <span>1. Phần mở thiệp</span>
          </span>
          <span
            className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
              gateEnabled
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {gateEnabled ? 'Bật' : 'Tắt'}
          </span>
        </button>

        {openBranches.gate && (
          <div className="pl-5 border-l-2 border-rose-border/80 ml-3 space-y-1">
            <button
              type="button"
              onClick={() => onSelectNode({ kind: 'gate' })}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                isSelected({ kind: 'gate' })
                  ? 'bg-rose-primary text-white shadow-sm font-semibold'
                  : 'text-rose-dark hover:bg-rose-surface'
              }`}
            >
              <span>Thiết kế Gate mở thiệp</span>
            </button>
          </div>
        )}
      </div>

      {/* CHA 2: KHỐI MENU (5 KHỐI CỐ ĐỊNH + KHỐI TÙY CHỌN) */}
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => toggleBranch('menu')}
          className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold text-rose-dark hover:bg-rose-surface/60 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            {openBranches.menu ? (
              <ChevronDown className="w-3.5 h-3.5 text-rose-muted" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-rose-muted" />
            )}
            <FolderTree className="w-4 h-4 text-rose-primary" />
            <span>2. Khối Menu</span>
          </span>
          <span className="text-[10px] text-rose-muted font-medium">
            {5 + customBlocks.length} khối
          </span>
        </button>

        {openBranches.menu && (
          <div className="pl-4 border-l-2 border-rose-border/80 ml-3 space-y-1">
            {/* 5 Khối Cố Định */}
            {fixedMenuItems.map((item) => {
              const active = isSelected({ kind: 'fixed', key: item.key });
              const visible = fixedVisibility[item.key];
              return (
                <div
                  key={item.key}
                  className={`flex items-center justify-between rounded-xl transition-all pr-1.5 ${
                    active
                      ? 'bg-rose-primary text-white shadow-sm'
                      : 'text-rose-dark hover:bg-rose-surface'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectNode({ kind: 'fixed', key: item.key })}
                    className="flex-1 flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-left min-w-0"
                  >
                    <span className="shrink-0">{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                    <span title="Khối cố định" className="shrink-0 flex items-center">
                      <Lock
                        className={`w-2.5 h-2.5 opacity-60 ${
                          active ? 'text-white' : 'text-rose-muted'
                        }`}
                      />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFixedVisibility(item.key);
                    }}
                    className={`p-1 rounded-lg transition-colors ${
                      active
                        ? 'hover:bg-white/20 text-white'
                        : 'hover:bg-rose-cherry/40 text-rose-muted'
                    }`}
                    title={visible ? 'Đang hiển thị (bấm để ẩn)' : 'Đang ẩn (bấm để hiện)'}
                  >
                    {visible ? (
                      <Eye className="w-3.5 h-3.5" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 opacity-55" />
                    )}
                  </button>
                </div>
              );
            })}

            {/* Các Khối Tùy Chọn Động */}
            {customBlocks.map((block) => {
              const active = isSelected({ kind: 'custom', id: block.id });
              return (
                <div
                  key={block.id}
                  className={`flex items-center justify-between rounded-xl transition-all pr-1.5 ${
                    active
                      ? 'bg-rose-primary text-white shadow-sm'
                      : 'bg-rose-bg/70 text-rose-dark hover:bg-rose-surface border border-rose-border/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectNode({ kind: 'custom', id: block.id })}
                    className="flex-1 flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-left min-w-0"
                  >
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span className="truncate">{block.menu_title || block.heading}</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        window.confirm(
                          `Xóa khối tùy chọn "${block.menu_title || block.heading}"?`
                        )
                      ) {
                        onDeleteCustomBlock(block.id);
                      }
                    }}
                    className={`p-1 rounded-lg transition-colors ${
                      active
                        ? 'hover:bg-white/20 text-white'
                        : 'hover:bg-red-50 text-rose-muted hover:text-red-600'
                    }`}
                    title="Xóa khối"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

            {/* Nút + Thêm khối */}
            <div className="pt-1.5 relative">
              <button
                type="button"
                onClick={() => setShowAddMenu(!showAddMenu)}
                className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/50 border border-dashed border-rose-primary/50 flex items-center justify-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Thêm khối</span>
              </button>

              {showAddMenu && (
                <div className="mt-1.5 p-1.5 bg-white rounded-2xl border border-rose-border shadow-xl space-y-1 z-30">
                  <p className="px-2 py-1 text-[10px] font-bold uppercase text-rose-muted">
                    Chọn loại khối tùy chọn
                  </p>
                  {customBlockOptions.map((opt) => (
                    <button
                      key={opt.type}
                      type="button"
                      onClick={() => {
                        onAddCustomBlock(opt.type);
                        setShowAddMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs text-rose-dark hover:bg-rose-surface hover:text-rose-primary text-left transition-colors"
                    >
                      <span className="text-rose-primary shrink-0">{opt.icon}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CHA 3: GIAO DIỆN WEB (GLOBAL THEME & EFFECTS) */}
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => toggleBranch('theme')}
          className="w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-bold text-rose-dark hover:bg-rose-surface/60 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            {openBranches.theme ? (
              <ChevronDown className="w-3.5 h-3.5 text-rose-muted" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-rose-muted" />
            )}
            <Palette className="w-4 h-4 text-rose-primary" />
            <span>3. Giao diện web</span>
          </span>
        </button>

        {openBranches.theme && (
          <div className="pl-5 border-l-2 border-rose-border/80 ml-3 space-y-1">
            <button
              type="button"
              onClick={() => onSelectNode({ kind: 'global_theme' })}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                isSelected({ kind: 'global_theme' })
                  ? 'bg-rose-primary text-white shadow-sm font-semibold'
                  : 'text-rose-dark hover:bg-rose-surface'
              }`}
            >
              <span>Màu sắc, Nhạc &amp; Hiệu ứng</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
