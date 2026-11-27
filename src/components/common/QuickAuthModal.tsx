import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart, Mail, Lock, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';

export const QuickAuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, pendingTemplate, setUser } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  if (!isAuthModalOpen) return null;

  const completeLogin = (loggedUser: {
    id?: string;
    email: string;
    fullName?: string;
    avatarUrl?: string;
    planType?: 'free' | 'basic' | 'vip';
    isDemo?: boolean;
  }) => {
    const templateCode = pendingTemplate?.code;
    setUser(loggedUser);
    closeAuthModal();
    if (templateCode) {
      navigate(`/chinh-sua/new?template=${templateCode}`);
    } else {
      navigate('/quan-ly');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!isSupabaseConfigured()) {
        completeLogin({
          id: 'demo-user-01',
          email: email || 'viet.nhuy@rosewedding.vn',
          fullName: fullName || email.split('@')[0] || 'Cặp đôi Rosé',
          planType: 'vip',
          isDemo: true,
        });
        return;
      }

      if (isRegister) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (signUpError) throw signUpError;
        completeLogin({
          id: data.user?.id,
          email: data.user?.email || email,
          fullName: fullName || email.split('@')[0],
          planType: 'free',
        });
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        completeLogin({
          id: data.user?.id,
          email: data.user?.email || email,
          fullName: data.user?.user_metadata?.full_name || email.split('@')[0],
          planType: 'free',
        });
      }
    } catch (err: any) {
      setError(err?.message || 'Đăng nhập thất bại. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!isSupabaseConfigured()) {
      handleDemoQuickStart();
      return;
    }
    const targetPath = pendingTemplate
      ? `#/chinh-sua/new?template=${pendingTemplate.code}`
      : '#/quan-ly';
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}${window.location.pathname}${targetPath}`,
      },
    });
  };

  const handleDemoQuickStart = () => {
    completeLogin({
      id: 'demo-user-01',
      email: 'viet.nhuy@rosewedding.vn',
      fullName: 'Quốc Việt & Như Ý',
      avatarUrl:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      planType: 'vip',
      isDemo: true,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-rose-dark/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-rose-border shadow-2xl relative space-y-5">
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 rounded-xl text-rose-muted hover:text-rose-primary hover:bg-rose-surface transition-colors"
          aria-label="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-rose-surface text-rose-primary flex items-center justify-center mx-auto border border-rose-cherry">
            <Heart className="w-6 h-6 fill-rose-primary" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-rose-dark">
            {isRegister ? 'Đăng ký để tạo thiệp' : 'Đăng nhập để tiếp tục'}
          </h3>
          {pendingTemplate ? (
            <p className="text-xs text-rose-muted">
              Bạn đang chọn mẫu{' '}
              <strong className="text-rose-primary">{pendingTemplate.name}</strong>. Đăng nhập để
              tự động mở trình tạo thiệp với mẫu này!
            </p>
          ) : (
            <p className="text-xs text-rose-muted">
              Lưu và tùy chỉnh thiệp cưới trực tuyến của riêng bạn
            </p>
          )}
        </div>

        <div className="flex p-1 bg-rose-surface rounded-xl border border-rose-border">
          <button
            type="button"
            onClick={() => setIsRegister(false)}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              !isRegister ? 'bg-white text-rose-primary shadow-sm' : 'text-rose-muted'
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => setIsRegister(true)}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              isRegister ? 'bg-white text-rose-primary shadow-sm' : 'text-rose-muted'
            }`}
          >
            Đăng ký mới
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {isRegister && (
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Họ và tên (VD: Quốc Việt)"
              className="w-full px-4 py-2.5 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
            />
          )}

          <div className="relative">
            <Mail className="w-4 h-4 text-rose-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email của bạn"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-rose-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mật khẩu (tối thiểu 6 ký tự)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-rose-border text-sm outline-none focus:border-rose-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 transition-all flex items-center justify-center"
          >
            <span>{loading ? 'Đang xử lý...' : isRegister ? 'Đăng ký & Tạo thiệp' : 'Đăng nhập & Tạo thiệp'}</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </button>
        </form>

        <div className="pt-3 border-t border-rose-border grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="inline-flex items-center justify-center text-xs font-semibold text-rose-dark bg-white hover:bg-rose-surface/60 px-3 py-2 rounded-xl border border-rose-border transition-colors"
          >
            Google OAuth
          </button>
          <button
            type="button"
            onClick={handleDemoQuickStart}
            className="inline-flex items-center justify-center text-xs font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 px-3 py-2 rounded-xl border border-rose-cherry transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            Demo VIP
          </button>
        </div>
      </div>
    </div>
  );
};
