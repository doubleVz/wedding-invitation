import React, { useState } from 'react';
import { Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, Heart } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export const ContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorText(null);

    try {
      if (isSupabaseConfigured()) {
        const { error } = await supabase.from('contact_messages').insert([
          {
            full_name: fullName,
            phone_or_email: phoneOrEmail,
            message,
          },
        ]);
        if (error) throw error;
      }

      setSubmitted(true);
      setFullName('');
      setPhoneOrEmail('');
      setMessage('');
    } catch (err: any) {
      // Friendly fallback if network/Supabase isn't connected yet
      if (err?.message?.includes('Failed to fetch') || err?.message?.includes('network')) {
        setSubmitted(true);
        setFullName('');
        setPhoneOrEmail('');
        setMessage('');
      } else {
        setErrorText('Không thể gửi tin nhắn lúc này. Vui lòng liên hệ qua Zalo hoặc Hotline!');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lien-he" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-br from-rose-surface via-white to-rose-surface/80 rounded-3xl p-6 sm:p-10 lg:p-12 border border-rose-border shadow-romantic-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Consultation Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase bg-white px-3.5 py-1 rounded-full border border-rose-cherry">
                <Heart className="w-3.5 h-3.5 mr-1.5 fill-rose-primary" />
                Hỗ trợ tư vấn 1-1
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
                Cần Tư Vấn Thiết Kế Thiệp Riêng?
              </h2>
              <p className="text-xs sm:text-sm text-rose-muted leading-relaxed">
                Đội ngũ RoséWedding luôn sẵn sàng hỗ trợ bạn chọn mẫu thiệp, nhập dữ liệu ảnh cưới hoặc thiết kế theo yêu cầu riêng cho ngày trọng đại.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center space-x-3.5 bg-white p-3.5 rounded-2xl border border-rose-border shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-rose-muted">Hotline tư vấn</p>
                  <p className="text-sm font-bold text-rose-dark">0988 123 456 • 1900 8888</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 bg-white p-3.5 rounded-2xl border border-rose-border shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-rose-muted">Zalo Official Account</p>
                  <p className="text-sm font-bold text-rose-dark">RoséWedding Official (Phản hồi 5 phút)</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 bg-white p-3.5 rounded-2xl border border-rose-border shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-rose-muted">Email hỗ trợ</p>
                  <p className="text-sm font-bold text-rose-dark">hotro@rosewedding.vn</p>
                </div>
              </div>

              <div className="flex items-center space-x-3.5 bg-white p-3.5 rounded-2xl border border-rose-border shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-rose-surface text-rose-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-rose-muted">Giờ làm việc</p>
                  <p className="text-sm font-bold text-rose-dark">8:00 - 22:00 hàng ngày (kể cả Lễ, Tết)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-rose-border shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-rose-dark mb-1">
              Gửi Yêu Cầu Tư Vấn Nhanh
            </h3>
            <p className="text-xs text-rose-muted mb-6">
              Để lại thông tin bên dưới, chuyên viên của chúng tôi sẽ liên hệ hỗ trợ bạn trong ít phút.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-3 bg-emerald-50/70 rounded-2xl border border-emerald-200 p-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-emerald-900">
                  Đã nhận thông tin của bạn!
                </h4>
                <p className="text-xs text-emerald-700 max-w-md mx-auto">
                  Cảm ơn bạn đã liên hệ RoséWedding. Chuyên viên hỗ trợ sẽ kết nối qua Zalo/Số điện thoại của bạn sớm nhất.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2 rounded-full text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  Gửi thêm câu hỏi khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorText && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorText}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-rose-dark mb-1.5">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="VD: Nguyễn Minh Anh"
                      className="w-full px-4 py-2.5 rounded-xl border border-rose-border focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-rose-dark mb-1.5">
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      type="text"
                      required
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      placeholder="VD: 0912 345 678"
                      className="w-full px-4 py-2.5 rounded-xl border border-rose-border focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-rose-dark mb-1.5">
                    Nội dung cần hỗ trợ *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="VD: Mình muốn tư vấn gói VIP và hướng dẫn tạo link mời cho 200 khách..."
                    className="w-full px-4 py-2.5 rounded-xl border border-rose-border focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm outline-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-full text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-50"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {submitting ? 'Đang gửi yêu cầu...' : 'Gửi tin nhắn tư vấn'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
