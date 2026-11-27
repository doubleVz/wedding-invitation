import React, { useState } from 'react';
import { X, CheckCircle2, Users, Heart, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RsvpStatus } from '../../types/database';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
  weddingId: string;
  coupleTitle: string;
  initialGuestName?: string;
  accentColor?: string;
}

export const RsvpModal: React.FC<RsvpModalProps> = ({
  isOpen,
  onClose,
  weddingId,
  coupleTitle,
  initialGuestName = '',
  accentColor = '#E11D48',
}) => {
  const defaultName = initialGuestName === 'Quý Khách' ? '' : initialGuestName;
  const [guestName, setGuestName] = useState(defaultName);
  const [groupName, setGroupName] = useState('Bạn bè');
  const [rsvpStatus, setRsvpStatus] = useState<RsvpStatus>('attending');
  const [attendeeCount, setAttendeeCount] = useState(1);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (isSupabaseConfigured()) {
        await supabase.from('guests').insert([
          {
            wedding_id: weddingId,
            guest_name: guestName,
            group_name: groupName,
            rsvp_status: rsvpStatus,
            attendee_count: rsvpStatus === 'attending' ? attendeeCount : 0,
            note,
          },
        ]);
      } else {
        // Persist in localStorage for offline/demo experience
        const key = `rose_rsvp_${weddingId}`;
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.unshift({
          id: `rsvp-${Date.now()}`,
          guest_name: guestName,
          group_name: groupName,
          rsvp_status: rsvpStatus,
          attendee_count: rsvpStatus === 'attending' ? attendeeCount : 0,
          note,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem(key, JSON.stringify(existing));
      }

      if (rsvpStatus === 'attending') {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.65 },
          colors: ['#E11D48', '#F43F5E', '#FBCFE8', '#F59E0B'],
        });
      }

      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-rose-dark/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-rose-border shadow-2xl relative">
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-rose-muted hover:text-rose-primary hover:bg-rose-surface transition-colors"
          aria-label="Đóng RSVP"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-rose-dark">
              Cảm Ơn Quý Khách Đã Phản Hồi!
            </h3>
            <p className="text-sm text-rose-muted leading-relaxed">
              {rsvpStatus === 'attending'
                ? `Gia đình ${coupleTitle} rất hân hạnh được đón tiếp ${guestName} (${attendeeCount} người) tại buổi tiệc!`
                : `Rất tiếc vì ${guestName} không thể tham dự. Gia đình ${coupleTitle} xin chân thành cảm ơn tình cảm của bạn!`}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-7 py-2.5 rounded-full text-sm font-semibold text-white shadow transition-all"
              style={{ backgroundColor: accentColor }}
            >
              Đóng cửa sổ
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-center space-y-1.5 pb-2 border-b border-rose-border">
              <div
                className="w-11 h-11 rounded-2xl mx-auto flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: accentColor }}
              >
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-rose-dark">
                Xác Nhận Tham Dự (RSVP)
              </h3>
              <p className="text-xs text-rose-muted">
                Giúp {coupleTitle} chuẩn bị tiệc đón tiếp chu đáo nhất
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-dark mb-1">
                Tên của bạn *
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="VD: Anh Minh Hoàng"
                className="w-full px-4 py-2.5 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-rose-dark mb-1">
                  Bạn là khách của
                </label>
                <select
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rose-border text-sm bg-white outline-none focus:border-rose-primary"
                >
                  <option value="Nhà trai">Khách Nhà Trai</option>
                  <option value="Nhà gái">Khách Nhà Gái</option>
                  <option value="Bạn bè">Bạn bè chung</option>
                  <option value="Đồng nghiệp">Đồng nghiệp</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-rose-dark mb-1">
                  Số người tham dự
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-rose-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={attendeeCount}
                    disabled={rsvpStatus === 'declined'}
                    onChange={(e) => setAttendeeCount(Number(e.target.value))}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-rose-border text-sm bg-white outline-none focus:border-rose-primary disabled:opacity-50"
                  >
                    <option value={1}>1 người (Chỉ mình tôi)</option>
                    <option value={2}>2 người</option>
                    <option value={3}>3 người</option>
                    <option value={4}>4 người</option>
                    <option value={5}>Gia đình (5+ người)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Attendance Choice Pills */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRsvpStatus('attending')}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  rsvpStatus === 'attending'
                    ? 'bg-rose-surface text-rose-primary border-rose-primary shadow-sm'
                    : 'bg-white text-rose-muted border-rose-border'
                }`}
              >
                ✓ Sẽ tham dự chung vui
              </button>
              <button
                type="button"
                onClick={() => setRsvpStatus('declined')}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  rsvpStatus === 'declined'
                    ? 'bg-gray-100 text-rose-dark border-gray-400 shadow-sm'
                    : 'bg-white text-rose-muted border-rose-border'
                }`}
              >
                ✕ Rất tiếc không thể đến
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-dark mb-1">
                Ghi chú thêm (nếu có)
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="VD: Mình ăn chay, hoặc lời nhắn gửi cô dâu chú rể..."
                className="w-full px-4 py-2 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full text-sm font-semibold text-white shadow-md transition-all flex items-center justify-center disabled:opacity-50"
              style={{ backgroundColor: accentColor }}
            >
              <Send className="w-4 h-4 mr-2" />
              {submitting ? 'Đang gửi xác nhận...' : 'Gửi xác nhận tham dự'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
