import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Heart, Eye, QrCode, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const HeroSection: React.FC = () => {
  const { goToCreateWedding } = useAuth();
  return (
    <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      {/* Soft radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[540px] bg-gradient-to-tr from-rose-cherry/45 via-rose-surface to-pink-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-surface border border-rose-cherry text-rose-primary text-xs sm:text-sm font-semibold shadow-sm">
              <Sparkles className="w-4 h-4 text-rose-primary" />
              <span>Nền tảng thiệp cưới online chuẩn Mobile-First 2026</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[54px] font-bold text-rose-dark leading-[1.16] tracking-tight">
              Tạo Thiệp Cưới Online &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-primary via-rose-accent to-pink-500">
                Website Cưới Độc Đáo
              </span>{' '}
              Trong 5 Phút
            </h1>

            <p className="text-base sm:text-lg text-rose-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Công cụ tạo thiệp hồng lãng mạn giúp bạn dễ dàng tự tay thiết kế website cưới riêng, gửi link mời cá nhân hóa không giới hạn qua Zalo, Facebook kèm hộp mừng cưới QR Code tiện lợi.
            </p>

            {/* 2 CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => goToCreateWedding()}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-lg shadow-rose-primary/30 hover:shadow-xl hover:shadow-rose-primary/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Tạo thiệp miễn phí ngay
              </button>

              <Link
                to="/kho-giao-dien"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-rose-primary bg-white hover:bg-rose-surface border border-rose-cherry shadow-sm hover:shadow transition-all duration-300"
              >
                Khám phá kho giao diện
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 border-t border-rose-border/80 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="font-serif text-2xl font-bold text-rose-dark">10,000+</p>
                <p className="text-xs text-rose-muted">Cặp đôi tin dùng</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-rose-primary">100%</p>
                <p className="text-xs text-rose-muted">Mượt mà trên Zalo</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-amber-600">4.9 / 5.0</p>
                <p className="text-xs text-rose-muted">Đánh giá hạnh phúc</p>
              </div>
            </div>
          </div>

          {/* Right Column: Laptop + Mobile Floating Mockups */}
          <div className="lg:col-span-6 relative flex justify-center items-center py-6">
            <div className="relative w-full max-w-xl">
              {/* Laptop Mockup */}
              <div className="animate-float-slow bg-white rounded-3xl p-2.5 sm:p-3 shadow-2xl shadow-rose-primary/15 border border-rose-border">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-rose-border/60 bg-rose-bg rounded-t-2xl">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="bg-white px-3 py-0.5 rounded-full text-[10px] text-rose-muted border border-rose-border truncate max-w-[200px]">
                    rosewedding.vn/#/thiep/quoc-viet-nhu-y
                  </div>
                  <div className="w-8" />
                </div>

                {/* Laptop Screen Content */}
                <div className="relative aspect-[16/10] rounded-b-2xl overflow-hidden bg-rose-surface">
                  <img
                    src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80"
                    alt="Laptop Wedding Website Mockup"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="inline-block w-fit px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-[10px] mb-2">
                      Trân trọng kính mời: Anh Minh Hoàng
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold">
                      Quốc Việt & Như Ý
                    </h3>
                    <p className="text-xs text-pink-100 mt-1 flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1.5" />
                      Save the Date: 20/11/2026 • White Palace TP.HCM
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Mobile Phone Mockup */}
              <div className="animate-float-delayed hidden sm:block absolute -bottom-8 -right-2 lg:-right-4 w-48 md:w-52 rounded-[32px] p-2 bg-white shadow-2xl shadow-rose-primary/25 border-2 border-rose-cherry z-20">
                <div className="rounded-[24px] overflow-hidden bg-rose-bg border border-rose-border relative aspect-[9/16]">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                    alt="Mobile Wedding Mockup"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3.5 text-white text-center">
                    <span className="text-[9px] uppercase tracking-widest text-pink-200">
                      Kính Mời Quý Khách
                    </span>
                    <p className="font-serif text-base font-bold leading-tight mt-0.5">
                      Quốc Việt & Như Ý
                    </p>
                    <Link
                      to="/thiep/quoc-viet-nhu-y"
                      className="mt-2.5 inline-flex items-center justify-center py-1.5 px-3 rounded-full text-[10px] font-semibold bg-rose-primary text-white shadow hover:bg-rose-accent transition-colors"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Mở thiệp mẫu
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Heart Badge Top Left */}
              <div className="hidden sm:flex absolute -top-5 -left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-rose-border items-center space-x-2 z-20">
                <div className="w-8 h-8 rounded-full bg-rose-surface flex items-center justify-center text-rose-primary">
                  <Heart className="w-4 h-4 fill-rose-primary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-rose-dark">Cá nhân hóa tên khách</p>
                  <p className="text-[10px] text-rose-muted">Gửi link Zalo chỉ 1 chạm</p>
                </div>
              </div>

              {/* Floating QR Badge Bottom Left */}
              <div className="hidden sm:flex absolute -bottom-5 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-rose-border items-center space-x-2 z-20">
                <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-rose-dark">Hộp mừng cưới QR</p>
                  <p className="text-[10px] text-emerald-600 font-semibold">Tích hợp VietQR 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
