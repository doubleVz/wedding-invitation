import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Eye,
  Crown,
  Heart,
  PlusCircle,
  LayoutDashboard,
  Edit3,
  Trash2,
  Users,
  MessageSquareHeart,
  Copy,
  CheckCircle2,
  Send,
  UserPlus,
  ExternalLink,
  Calendar,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  getUserWeddings,
  deleteWedding,
  getWeddingGuests,
  addWeddingGuest,
  deleteWeddingGuest,
  getWeddingWishes,
  deleteWeddingWish,
} from '../lib/weddingService';
import { Guest, Wedding, Wish } from '../types/database';

export const DashboardPage: React.FC = () => {
  const { user, openAuthModal } = useAuth();
  const navigate = useNavigate();

  const [weddings, setWeddings] = useState<Wedding[]>([]);
  const [loadingWeddings, setLoadingWeddings] = useState(true);
  const [selectedWeddingId, setSelectedWeddingId] = useState<string>('');
  const [activePanel, setActivePanel] = useState<'guests' | 'wishes'>('guests');

  // Guests & Wishes state
  const [guests, setGuests] = useState<Guest[]>([]);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestGroup, setNewGuestGroup] = useState('Bạn bè');
  const [addingGuest, setAddingGuest] = useState(false);
  const [copiedGuestId, setCopiedGuestId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoadingWeddings(true);

    getUserWeddings(user.id).then((list) => {
      if (!active) return;
      setWeddings(list);
      if (list.length > 0 && !selectedWeddingId) {
        setSelectedWeddingId(list[0].id);
      }
      setLoadingWeddings(false);
    });

    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (!selectedWeddingId) return;
    let active = true;

    Promise.all([
      getWeddingGuests(selectedWeddingId),
      getWeddingWishes(selectedWeddingId),
    ]).then(([guestList, wishList]) => {
      if (!active) return;
      setGuests(guestList);
      setWishes(wishList);
    });

    return () => {
      active = false;
    };
  }, [selectedWeddingId]);

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-3xl bg-rose-surface text-rose-primary flex items-center justify-center mx-auto border border-rose-cherry">
          <LayoutDashboard className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-rose-dark">
          Không gian Quản lý Thiệp cưới
        </h1>
        <p className="text-sm text-rose-muted">
          Vui lòng đăng nhập để tạo thiệp mới, tùy chỉnh thông tin cưới và quản lý danh sách khách mời.
        </p>
        <button
          type="button"
          onClick={() => openAuthModal()}
          className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md transition-all"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Đăng nhập ngay
        </button>
      </div>
    );
  }

  const selectedWedding =
    weddings.find((w) => w.id === selectedWeddingId) || weddings[0];

  const buildPersonalizedUrl = (slug: string, guestName: string) => {
    const base = `${window.location.origin}${window.location.pathname}`;
    return `${base}#/thiep/${slug}?to=${encodeURIComponent(guestName)}`;
  };

  const handleCopyGuestLink = (guest: Guest) => {
    if (!selectedWedding) return;
    const url = buildPersonalizedUrl(selectedWedding.slug, guest.guest_name);
    navigator.clipboard.writeText(url);
    setCopiedGuestId(guest.id);
    setTimeout(() => setCopiedGuestId(null), 2000);
  };

  const handleSendZalo = (guest: Guest) => {
    if (!selectedWedding) return;
    const url = buildPersonalizedUrl(selectedWedding.slug, guest.guest_name);
    const shareText = `Trân trọng kính mời ${guest.guest_name} đến chung vui lễ cưới của ${selectedWedding.groom_name} & ${selectedWedding.bride_name}! Xem thiệp tại: ${url}`;
    navigator.clipboard.writeText(shareText);
    setCopiedGuestId(guest.id);
    setTimeout(() => setCopiedGuestId(null), 2500);
    window.open(
      `https://zalo.me/share?url=${encodeURIComponent(url)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWedding || !newGuestName.trim()) return;
    setAddingGuest(true);

    try {
      const created = await addWeddingGuest({
        wedding_id: selectedWedding.id,
        guest_name: newGuestName.trim(),
        group_name: newGuestGroup,
        rsvp_status: 'pending',
        attendee_count: 1,
      });
      setGuests((prev) => [created, ...prev]);
      setNewGuestName('');
    } finally {
      setAddingGuest(false);
    }
  };

  const handleDeleteGuest = async (guestId: string) => {
    if (!selectedWedding) return;
    await deleteWeddingGuest(guestId, selectedWedding.id);
    setGuests((prev) => prev.filter((g) => g.id !== guestId));
  };

  const handleDeleteWish = async (wishId: string) => {
    if (!selectedWedding) return;
    await deleteWeddingWish(wishId, selectedWedding.id);
    setWishes((prev) => prev.filter((w) => w.id !== wishId));
  };

  const handleDeleteWedding = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa thiệp cưới này?')) return;
    await deleteWedding(id, user.id);
    const nextList = weddings.filter((w) => w.id !== id);
    setWeddings(nextList);
    if (selectedWeddingId === id) {
      setSelectedWeddingId(nextList[0]?.id || '');
    }
  };

  // RSVP Stats
  const attendingGuests = guests.filter((g) => g.rsvp_status === 'attending');
  const totalAttendees = attendingGuests.reduce(
    (sum, g) => sum + (g.attendee_count || 1),
    0
  );
  const pendingCount = guests.filter((g) => g.rsvp_status === 'pending').length;
  const declinedCount = guests.filter((g) => g.rsvp_status === 'declined').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 sm:p-8 rounded-3xl border border-rose-border shadow-romantic">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center text-xs font-semibold text-rose-primary bg-rose-surface px-3 py-1 rounded-full border border-rose-cherry">
              <Crown className="w-3.5 h-3.5 mr-1 text-amber-500" />
              Gói: {(user.planType || 'free').toUpperCase()}
            </span>
            {!isSupabaseConfigured() && (
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                Chế độ Demo LocalStorage
              </span>
            )}
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-rose-dark">
            Xin chào, {user.fullName || user.email}!
          </h1>
          <p className="text-xs sm:text-sm text-rose-muted">
            Quản lý danh sách thiệp cưới, tạo link mời cá nhân hóa và theo dõi phản hồi RSVP từ khách mời.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/kho-giao-dien"
            className="inline-flex items-center px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 border border-rose-border transition-colors"
          >
            Chọn từ kho mẫu
          </Link>
          <button
            type="button"
            onClick={() => navigate('/chinh-sua/new?template=VIP-01')}
            className="inline-flex items-center px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 transition-all"
          >
            <PlusCircle className="w-4 h-4 mr-1.5" />
            Tạo thiệp mới
          </button>
        </div>
      </div>

      {/* Section 1: Danh sách thiệp cưới đã tạo */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-rose-dark flex items-center">
            <Heart className="w-5 h-5 text-rose-primary fill-rose-primary mr-2" />
            Thiệp Cưới Của Tôi ({weddings.length})
          </h2>
        </div>

        {loadingWeddings ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-rose-border text-sm text-rose-muted">
            Đang tải danh sách thiệp cưới...
          </div>
        ) : weddings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-rose-border space-y-4">
            <Heart className="w-12 h-12 text-rose-cherry mx-auto" />
            <h3 className="font-serif text-xl font-bold text-rose-dark">
              Bạn chưa tạo thiệp cưới nào
            </h3>
            <p className="text-xs sm:text-sm text-rose-muted max-w-md mx-auto">
              Hãy chọn một mẫu giao diện yêu thích để bắt đầu thiết kế website cưới trong 5 phút!
            </p>
            <Link
              to="/kho-giao-dien"
              className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Khám phá kho giao diện
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {weddings.map((w) => {
              const isSelected = selectedWedding?.id === w.id;
              return (
                <div
                  key={w.id}
                  className={`bg-white rounded-3xl p-5 border transition-all flex flex-col sm:flex-row gap-5 items-center ${
                    isSelected
                      ? 'border-rose-primary shadow-romantic-lg ring-1 ring-rose-cherry'
                      : 'border-rose-border shadow-sm hover:shadow-romantic'
                  }`}
                >
                  <img
                    src={w.cover_image_url}
                    alt={`${w.groom_name} & ${w.bride_name}`}
                    className="w-full sm:w-36 h-44 rounded-2xl object-cover border border-rose-border shrink-0"
                  />

                  <div className="flex-1 w-full space-y-2.5 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-surface text-rose-primary border border-rose-cherry">
                        {w.template_code || 'VIP-01'}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          w.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {w.is_published ? 'Đang xuất bản' : 'Bản nháp'}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-rose-dark">
                      {w.groom_name} &amp; {w.bride_name}
                    </h3>

                    <p className="text-xs text-rose-muted flex items-center justify-center sm:justify-start">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
                      Ngày cưới: {w.wedding_date.split('-').reverse().join('/')}
                    </p>

                    <p className="text-[11px] text-rose-muted truncate">
                      Link: <span className="font-mono">/#/thiep/{w.slug}</span>
                    </p>

                    {/* Action Buttons */}
                    <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <Link
                        to={`/chinh-sua/${w.id}`}
                        className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-rose-primary text-white hover:bg-rose-accent shadow-sm transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5 mr-1" />
                        Chỉnh sửa Studio
                      </Link>

                      <button
                        type="button"
                        onClick={() => setSelectedWeddingId(w.id)}
                        className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                          isSelected
                            ? 'bg-rose-surface text-rose-primary border-rose-primary'
                            : 'bg-white text-rose-dark border-rose-border hover:bg-rose-surface'
                        }`}
                      >
                        <Users className="w-3.5 h-3.5 mr-1" />
                        Khách mời
                      </button>

                      <Link
                        to={`/thiep/${w.slug}`}
                        className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-rose-dark border border-rose-border hover:bg-rose-surface transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        Xem
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeleteWedding(w.id)}
                        className="p-1.5 rounded-full text-rose-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Xóa thiệp"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Quản lý Khách mời & Lời chúc cho thiệp đang chọn */}
      {selectedWedding && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-border shadow-romantic space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-rose-border pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-primary">
                Đang quản lý thiệp
              </span>
              <h2 className="font-serif text-2xl font-bold text-rose-dark">
                {selectedWedding.groom_name} &amp; {selectedWedding.bride_name}
              </h2>
            </div>

            {/* Switcher: Khách mời vs Lời chúc */}
            <div className="flex p-1 bg-rose-surface rounded-2xl border border-rose-border w-fit">
              <button
                type="button"
                onClick={() => setActivePanel('guests')}
                className={`inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activePanel === 'guests'
                    ? 'bg-white text-rose-primary shadow-sm'
                    : 'text-rose-muted hover:text-rose-dark'
                }`}
              >
                <Users className="w-4 h-4 mr-1.5" />
                Khách mời &amp; Link riêng ({guests.length})
              </button>
              <button
                type="button"
                onClick={() => setActivePanel('wishes')}
                className={`inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activePanel === 'wishes'
                    ? 'bg-white text-rose-primary shadow-sm'
                    : 'text-rose-muted hover:text-rose-dark'
                }`}
              >
                <MessageSquareHeart className="w-4 h-4 mr-1.5" />
                Sổ lưu bút ({wishes.length})
              </button>
            </div>
          </div>

          {activePanel === 'guests' ? (
            <div className="space-y-6">
              {/* RSVP Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-rose-bg border border-rose-border">
                  <p className="text-xs text-rose-muted">Tổng khách mời</p>
                  <p className="font-serif text-2xl font-bold text-rose-dark mt-1">
                    {guests.length}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                  <p className="text-xs text-emerald-700 font-medium">Xác nhận tham dự</p>
                  <p className="font-serif text-2xl font-bold text-emerald-800 mt-1">
                    {attendingGuests.length}{' '}
                    <span className="text-xs font-sans font-normal">
                      ({totalAttendees} người)
                    </span>
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                  <p className="text-xs text-amber-700 font-medium">Chờ phản hồi</p>
                  <p className="font-serif text-2xl font-bold text-amber-800 mt-1">
                    {pendingCount}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-600">Không thể tham dự</p>
                  <p className="font-serif text-2xl font-bold text-gray-700 mt-1">
                    {declinedCount}
                  </p>
                </div>
              </div>

              {/* Add Guest & Generate Personalized Link Form */}
              <form
                onSubmit={handleAddGuest}
                className="bg-rose-surface/50 p-4 sm:p-5 rounded-2xl border border-rose-border flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
              >
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-rose-dark mb-1">
                    Tên khách mời (sẽ hiển thị trên thiệp) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="VD: Chị Lan, Anh Minh Hoàng, Gia đình Bác Tư..."
                    className="w-full px-4 py-2.5 rounded-xl border border-rose-border bg-white text-sm outline-none focus:border-rose-primary"
                  />
                </div>

                <div className="sm:w-44">
                  <label className="block text-xs font-semibold text-rose-dark mb-1">
                    Nhóm khách
                  </label>
                  <select
                    value={newGuestGroup}
                    onChange={(e) => setNewGuestGroup(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-rose-border bg-white text-sm outline-none focus:border-rose-primary"
                  >
                    <option value="Bạn bè">Bạn bè</option>
                    <option value="Nhà trai">Nhà trai</option>
                    <option value="Nhà gái">Nhà gái</option>
                    <option value="Đồng nghiệp">Đồng nghiệp</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={addingGuest}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-sm transition-colors disabled:opacity-50"
                >
                  <UserPlus className="w-4 h-4 mr-1.5" />
                  Thêm &amp; Tạo Link
                </button>
              </form>

              {/* Guests & Personalized Links Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
                  <thead>
                    <tr className="border-b border-rose-border text-rose-muted text-xs">
                      <th className="py-3 px-3 font-semibold">Khách mời</th>
                      <th className="py-3 px-3 font-semibold">Nhóm</th>
                      <th className="py-3 px-3 font-semibold">Trạng thái RSVP</th>
                      <th className="py-3 px-3 font-semibold">Số người</th>
                      <th className="py-3 px-3 font-semibold text-right">
                        Gửi thiệp cá nhân hóa
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rose-border/60">
                    {guests.map((guest) => {
                      const isCopied = copiedGuestId === guest.id;
                      const personalizedLink = buildPersonalizedUrl(
                        selectedWedding.slug,
                        guest.guest_name
                      );

                      return (
                        <tr
                          key={guest.id}
                          className="hover:bg-rose-surface/30 transition-colors"
                        >
                          <td className="py-3.5 px-3">
                            <p className="font-semibold text-rose-dark">
                              {guest.guest_name}
                            </p>
                            {guest.note && (
                              <p className="text-[11px] text-rose-muted italic mt-0.5">
                                "{guest.note}"
                              </p>
                            )}
                          </td>

                          <td className="py-3.5 px-3 text-xs text-rose-muted">
                            {guest.group_name || 'Bạn bè'}
                          </td>

                          <td className="py-3.5 px-3">
                            {guest.rsvp_status === 'attending' ? (
                              <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Sẽ tham dự
                              </span>
                            ) : guest.rsvp_status === 'declined' ? (
                              <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-600">
                                Không tham dự
                              </span>
                            ) : (
                              <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                                Chờ phản hồi
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 px-3 text-xs font-medium text-rose-dark">
                            {guest.rsvp_status === 'declined'
                              ? '0'
                              : `${guest.attendee_count || 1} người`}
                          </td>

                          <td className="py-3.5 px-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleCopyGuestLink(guest)}
                                className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                                  isCopied
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-rose-surface text-rose-primary border-rose-cherry hover:bg-rose-cherry/40'
                                }`}
                                title={personalizedLink}
                              >
                                {isCopied ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                                    Đã copy
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5 mr-1" />
                                    Copy link
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleSendZalo(guest)}
                                className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 transition-colors"
                              >
                                <Send className="w-3 h-3 mr-1" />
                                Gửi qua Zalo
                              </button>

                              <Link
                                to={`/thiep/${selectedWedding.slug}?to=${encodeURIComponent(
                                  guest.guest_name
                                )}`}
                                className="p-1.5 rounded-full text-rose-muted hover:text-rose-primary hover:bg-rose-surface transition-colors"
                                title="Mở thiệp của khách này"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Link>

                              <button
                                type="button"
                                onClick={() => handleDeleteGuest(guest.id)}
                                className="p-1.5 rounded-full text-rose-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                                title="Xóa khách mời"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Wishes Manager Panel */
            <div className="space-y-3">
              {wishes.length === 0 ? (
                <p className="text-center py-8 text-sm text-rose-muted">
                  Chưa có lời chúc nào được gửi đến thiệp này.
                </p>
              ) : (
                wishes.map((w) => (
                  <div
                    key={w.id}
                    className="p-4 rounded-2xl bg-rose-bg border border-rose-border flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-rose-primary">
                        {w.sender_name}
                      </p>
                      <p className="text-xs sm:text-sm text-rose-dark leading-relaxed">
                        {w.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteWish(w.id)}
                      className="p-2 rounded-xl text-rose-muted hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                      title="Xóa lời chúc"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
