import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Heart, Sparkles, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export const AuthPage: React.FC = () => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const redirectPath = searchParams.get('redirect') || '/quan-ly';
  const templateCode = searchParams.get('template');

  const resolveDestination = () => {
    if (!templateCode) return redirectPath;
    const separator = redirectPath.includes('?') ? '&' : '?';
    return `${redirectPath}${separator}template=${encodeURIComponent(templateCode)}`;
  };

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const destination = resolveDestination();

    try {
      if (!isSupabaseConfigured()) {
        setUser({
          id: 'demo-user-01',
          email: email || 'viet.nhuy@rosewedding.vn',
          fullName: fullName || email.split('@')[0] || 'Cặp đôi Rosé',
          planType: 'vip',
          isDemo: true,
        });
        setMessage({
          type: 'success',
          text: isRegister
            ? 'Đăng ký thành công! Đang mở trình thiết kế thiệp...'
            : 'Đăng nhập thành công! Đang chuyển hướng...',
        });
        setTimeout(() => navigate(destination, { replace: true }), 450);
        return;
      }

      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });
        if (error) throw error;

        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email || email,
            fullName: fullName || email.split('@')[0],
            planType: 'free',
          });
        }
        setMessage({
          type: 'success',
          text: data.session
            ? 'Đăng ký thành công! Đang chuyển sang trình tạo thiệp...'
            : 'Đăng ký thành công! Vui lòng kiểm tra email xác nhận hoặc đăng nhập ngay.',
        });
        if (data.session) {
          setTimeout(() => navigate(destination, { replace: true }), 450);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        setUser({
          id: data.user?.id,
          email: data.user?.email || email,
          fullName: data.user?.user_metadata?.full_name || email.split('@')[0],
          planType: 'free',
        });
        setMessage({
          type: 'success',
          text: 'Đăng nhập thành công! Đang chuyển hướng...',
        });
        setTimeout(() => navigate(destination, { replace: true }), 400);
      }
    } catch (err: any) {
      setMessage({
        type: 'error',
        text: err?.message || 'Đã có lỗi xảy ra. Vui lòng kiểm tra lại thông tin!',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!isSupabaseConfigured()) {
      handleDemoLogin();
      return;
    }

    setLoading(true);
    setMessage(null);
    const destination = resolveDestination();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}${window.location.pathname}#${destination}`,
      },
    });
    if (error) {
      setMessage({
        type: 'error',
        text: error.message || 'Không thể kết nối Google OAuth.',
      });
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    const destination = resolveDestination();
    setUser({
      id: 'demo-user-01',
      email: 'viet.nhuy@rosewedding.vn',
      fullName: 'Quốc Việt & Như Ý',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      planType: 'vip',
      isDemo: true,
    });
    setMessage({
      type: 'success',
      text: 'Đã đăng nhập nhanh với tài khoản Demo VIP! Đang mở trang tạo thiệp...',
    });
    setTimeout(() => navigate(destination, { replace: true }), 350);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-3xl overflow-hidden border border-rose-border shadow-romantic-lg grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
        {/* Left Column: Romantic Photo & Quote */}
        <div className="md:col-span-5 relative p-8 sm:p-10 flex flex-col justify-between overflow-hidden text-white">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
            alt="Ảnh cưới pastel"
            className="absolute inset-0 w-full h-full object-cover brightness-[0.65]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/90 via-rose-dark/45 to-rose-primary/35" />

          <div className="relative z-10 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-sm flex items-center justify-center text-rose-primary shadow">
              <Heart className="w-6 h-6 fill-rose-primary" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
              Bắt đầu hành trình hạnh phúc của riêng hai bạn
            </h2>

            <p className="text-xs sm:text-sm text-pink-100 leading-relaxed italic">
              "Tình yêu không phải là tìm kiếm một người hoàn hảo, mà là cùng nhau biến những khoảnh khắc bình dị thành trọn đời."
            </p>
          </div>

          <div className="relative z-10 pt-6 space-y-2.5 border-t border-white/25 text-xs text-pink-50">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-pink-200 shrink-0" />
              <span>Thiết kế Gate mở thiệp &amp; cây khối nội dung trực quan</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-pink-200 shrink-0" />
              <span>Tùy chọn hàng chục Font chữ Việt hóa nghệ thuật</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-pink-200 shrink-0" />
              <span>Lưu trữ ảnh cưới &amp; lời chúc an toàn trên Supabase</span>
            </div>
          </div>
        </div>

        {/* Right Column: Supabase Auth Form */}
        <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          {searchParams.get('redirect') && (
            <div className="mb-5 px-4 py-2.5 rounded-2xl bg-rose-surface border border-rose-cherry text-xs text-rose-primary font-medium flex items-center">
              <Sparkles className="w-4 h-4 mr-2 shrink-0" />
              <span>
                Đăng nhập để mở ngay trình tạo thiệp mới
                {templateCode ? ` với mẫu ${templateCode}` : ''}.
              </span>
            </div>
          )}

          <div className="flex items-center p-1 bg-rose-surface rounded-2xl mb-7 border border-rose-border max-w-xs">
            <button
              type="button"
              onClick={() => {
                setIsRegister(false);
                setMessage(null);
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
                !isRegister
                  ? 'bg-white text-rose-primary shadow-sm'
                  : 'text-rose-muted hover:text-rose-dark'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRegister(true);
                setMessage(null);
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
                isRegister
                  ? 'bg-white text-rose-primary shadow-sm'
                  : 'text-rose-muted hover:text-rose-dark'
              }`}
            >
              Đăng ký mới
            </button>
          </div>

          <div className="mb-6">
            <h3 className="font-serif text-2xl font-bold text-rose-dark">
              {isRegister ? 'Tạo tài khoản RoséWedding' : 'Chào mừng bạn quay lại'}
            </h3>
            <p className="text-xs text-rose-muted mt-1">
              {isRegister
                ? 'Điền thông tin để bắt đầu thiết kế thiệp cưới qua Supabase Auth'
                : 'Đăng nhập để tạo mới hoặc quản lý thiệp cưới của bạn'}
            </p>
          </div>

          {message && (
            <div
              className={`mb-5 p-3.5 rounded-2xl text-xs ${
                message.type === 'success'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-semibold text-rose-dark mb-1.5">
                  Họ và tên
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Quốc Việt"
                  className="w-full px-4 py-2.5 rounded-xl border border-rose-border focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm outline-none transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-rose-dark mb-1.5">
                Địa chỉ Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-rose-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tenbancuoi@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-rose-border focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-rose-dark mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-rose-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ít nhất 6 ký tự"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-rose-border focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-50"
            >
              {loading ? (
                'Đang xử lý...'
              ) : (
                <>
                  <span>{isRegister ? 'Đăng ký tài khoản' : 'Đăng nhập ngay'}</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-rose-border" />
            <span className="text-[11px] text-rose-muted uppercase tracking-wider">Hoặc</span>
            <div className="h-px flex-1 bg-rose-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-dark bg-white hover:bg-rose-surface/60 border border-rose-border shadow-sm transition-colors"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              Đăng nhập Google
            </button>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 border border-rose-cherry transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Dùng thử Demo VIP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
