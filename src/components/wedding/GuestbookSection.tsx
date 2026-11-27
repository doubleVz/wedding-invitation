import React, { useEffect, useState } from 'react';
import { Send, MessageSquareHeart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Wish } from '../../types/database';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

interface GuestbookSectionProps {
  weddingId: string;
  initialGuestName?: string;
  accentColor?: string;
  surfaceColor?: string;
}

const DEFAULT_WISHES: Wish[] = [
  {
    id: 'w-1',
    wedding_id: 'default',
    sender_name: 'Anh Hoàng & Chị Mai',
    message: 'Chúc hai em trăm năm hạnh phúc, mãi mãi ngọt ngào và luôn thấu hiểu nhau trên chặng đường sắp tới!',
    is_approved: true,
    created_at: '2026-11-18T10:00:00Z',
  },
  {
    id: 'w-2',
    wedding_id: 'default',
    sender_name: 'Gia đình Bác Hùng',
    message: 'Mừng ngày vui trọng đại của hai cháu. Chúc gia đình nhỏ luôn tràn ngập tiếng cười và bình an!',
    is_approved: true,
    created_at: '2026-11-17T14:30:00Z',
  },
  {
    id: 'w-3',
    wedding_id: 'default',
    sender_name: 'Hội bạn thân Đại học',
    message: 'Chúc mừng đôi trẻ chính thức về chung một nhà! Hẹn gặp tại tiệc cưới để nâng ly chúc phúc hết mình nhé!',
    is_approved: true,
    created_at: '2026-11-16T09:15:00Z',
  },
];

const WISH_SUGGESTIONS = [
  'Chúc hai bạn trăm năm hạnh phúc, đầu bạc răng long!',
  'Chúc mừng ngày trọng đại! Sớm có tin vui nhé hai bạn!',
  'Mãi mãi yêu thương, trân trọng và đồng hành cùng nhau nhé!',
  'Hạnh phúc viên mãn, gia đình nhỏ luôn ngập tràn tiếng cười!',
];

export const GuestbookSection: React.FC<GuestbookSectionProps> = ({
  weddingId,
  initialGuestName = '',
  accentColor = '#E11D48',
  surfaceColor = '#FFF0F3',
}) => {
  const defaultSender = initialGuestName === 'Quý Khách' ? '' : initialGuestName;
  const [wishes, setWishes] = useState<Wish[]>(DEFAULT_WISHES);
  const [senderName, setSenderName] = useState(defaultSender);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Load saved wishes from Supabase or localStorage
  useEffect(() => {
    let active = true;

    const loadWishes = async () => {
      if (isSupabaseConfigured()) {
        const { data, error } = await supabase
          .from('wishes')
          .select('*')
          .eq('wedding_id', weddingId)
          .eq('is_approved', true)
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0 && active) {
          setWishes(data);
          return;
        }
      }

      const localKey = `rose_wishes_${weddingId}`;
      const saved = localStorage.getItem(localKey);
      if (saved && active) {
        try {
          const parsed: Wish[] = JSON.parse(saved);
          setWishes([...parsed, ...DEFAULT_WISHES]);
        } catch {
          setWishes(DEFAULT_WISHES);
        }
      }
    };

    loadWishes();
    return () => {
      active = false;
    };
  }, [weddingId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSubmitting(true);

    const newWish: Wish = {
      id: `wish-${Date.now()}`,
      wedding_id: weddingId,
      sender_name: senderName.trim(),
      message: message.trim(),
      is_approved: true,
      created_at: new Date().toISOString(),
    };

    try {
      if (isSupabaseConfigured()) {
        await supabase.from('wishes').insert([
          {
            wedding_id: weddingId,
            sender_name: newWish.sender_name,
            message: newWish.message,
          },
        ]);
      } else {
        const localKey = `rose_wishes_${weddingId}`;
        const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
        localStorage.setItem(localKey, JSON.stringify([newWish, ...existing]));
      }

      setWishes((prev) => [newWish, ...prev]);
      setMessage('');

      confetti({
        particleCount: 45,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#E11D48', '#FBCFE8', '#F59E0B'],
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="so-luu-but"
      className="py-16 px-4 border-y border-rose-border"
      style={{ backgroundColor: surfaceColor }}
    >
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <span
            className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-white border border-rose-border"
            style={{ color: accentColor }}
          >
            <MessageSquareHeart className="w-3.5 h-3.5 mr-1.5" />
            Sổ lưu bút online
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
            Gửi Lời Chúc Đến Cặp Đôi
          </h2>
          <p className="text-xs sm:text-sm text-rose-muted">
            Mỗi lời chúc của bạn là món quà tinh thần vô giá cho hành trình mới
          </p>
        </div>

        {/* Guestbook Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 sm:p-8 rounded-3xl border border-rose-border shadow-romantic space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-rose-dark mb-1.5">
              Tên của bạn *
            </label>
            <input
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Ví dụ: Anh Tuấn & Chị Lan"
              className="w-full px-4 py-2.5 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-rose-dark mb-1.5">
              Lời chúc phúc *
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Gửi gắm lời chúc ngọt ngào nhất tới cô dâu chú rể..."
              className="w-full px-4 py-2.5 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/40"
            />
          </div>

          {/* Quick Wish Suggestions */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold text-rose-muted flex items-center">
              <Sparkles className="w-3 h-3 mr-1" style={{ color: accentColor }} />
              Gợi ý câu chúc nhanh (bấm để chọn):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {WISH_SUGGESTIONS.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMessage(s)}
                  className="text-[11px] px-3 py-1 rounded-full bg-rose-surface hover:bg-rose-cherry/50 text-rose-dark border border-rose-border transition-colors text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-6 rounded-full text-sm font-semibold text-white shadow-md hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-50"
            style={{ backgroundColor: accentColor }}
          >
            <Send className="w-4 h-4 mr-2" />
            {submitting ? 'Đang gửi lời chúc...' : 'Gửi lời chúc ngay'}
          </button>
        </form>

        {/* Wishes Feed */}
        <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="bg-white p-5 rounded-2xl border border-rose-border shadow-sm space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold" style={{ color: accentColor }}>
                  {w.sender_name}
                </p>
                <span className="text-[10px] text-rose-muted">
                  Lời chúc phúc
                </span>
              </div>
              <p className="text-xs sm:text-sm text-rose-dark leading-relaxed">
                {w.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
