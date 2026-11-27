import React from 'react';
import { Palette, FileEdit, Sparkles, Send } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: 'Bước 1',
      icon: <Palette className="w-6 h-6 text-rose-primary" />,
      title: 'Chọn mẫu thiệp',
      desc: 'Duyệt kho giao diện VIP & Miễn phí, xem trước trên khung nhìn điện thoại và chọn mẫu ưng ý.',
    },
    {
      num: 'Bước 2',
      icon: <FileEdit className="w-6 h-6 text-rose-primary" />,
      title: 'Nhập thông tin cưới',
      desc: 'Điền tên cô dâu chú rể, lịch trình lễ cưới, tải lên bộ ảnh kỷ niệm & mã QR ngân hàng.',
    },
    {
      num: 'Bước 3',
      icon: <Sparkles className="w-6 h-6 text-rose-primary" />,
      title: 'Tùy chỉnh & Xuất bản',
      desc: 'Chọn nhạc nền du dương, kiểm tra bản xem trước và xuất bản đường link thiệp riêng.',
    },
    {
      num: 'Bước 4',
      icon: <Send className="w-6 h-6 text-rose-primary" />,
      title: 'Gửi thiệp & Quản lý',
      desc: 'Tạo link riêng gắn tên từng khách mời, gửi qua Zalo/Messenger và theo dõi lời chúc.',
    },
  ];

  return (
    <section id="quy-trinh" className="bg-rose-surface/45 py-16 border-y border-rose-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="inline-block text-xs font-bold tracking-wider text-rose-primary uppercase bg-white px-3.5 py-1 rounded-full border border-rose-border">
            Cách thực hiện
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
            Quy Trình 4 Bước Tạo Thiệp Đơn Giản
          </h2>
          <p className="text-xs sm:text-sm text-rose-muted">
            Không cần biết lập trình hay thiết kế — chỉ 5 phút thao tác để hoàn thành website cưới trọn vẹn
          </p>
        </div>

        {/* 4 Steps connected by dashed pink line on desktop */}
        <div className="relative">
          {/* Connecting Dashed Pink Line (Desktop only) */}
          <div
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] border-t-2 border-dashed border-rose-primary/35 z-0 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Circle Icon */}
                <div className="relative mb-5">
                  <div className="w-28 h-28 rounded-full bg-white border-2 border-dashed border-rose-cherry flex items-center justify-center shadow-romantic group-hover:border-rose-primary group-hover:scale-105 transition-all duration-300">
                    <div className="w-20 h-20 rounded-full bg-rose-surface flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  <span className="absolute -top-1 -right-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-primary text-white shadow">
                    0{idx + 1}
                  </span>
                </div>

                {/* Step Card Content */}
                <div className="bg-white p-5 rounded-2xl border border-rose-border shadow-sm w-full flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-primary">
                    {step.num}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-rose-dark mt-1 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-rose-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
