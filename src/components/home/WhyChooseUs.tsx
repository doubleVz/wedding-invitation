import React from 'react';
import { Wallet, RefreshCw, Users, BookHeart, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: <Wallet className="w-5 h-5 text-rose-primary" />,
      title: 'Tiết kiệm chi phí & Thời gian',
      desc: 'Tạo thiệp miễn phí, không tốn chi phí in ấn đắt đỏ hay công sức gửi thiệp giấy đến từng bạn bè ở xa.',
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-rose-primary" />,
      title: 'Dễ dàng chỉnh sửa mọi lúc',
      desc: 'Sai giờ tiệc hay thay đổi sảnh đãi khách? Sửa ngay trên web, đường link đã gửi cho khách vẫn tự động cập nhật tức thì.',
    },
    {
      icon: <Users className="w-5 h-5 text-rose-primary" />,
      title: 'Quản lý khách mời khoa học',
      desc: 'Thống kê chính xác số lượng khách xác nhận tham dự (RSVP) và số người đi cùng để đặt cỗ bàn chuẩn xác.',
    },
    {
      icon: <BookHeart className="w-5 h-5 text-rose-primary" />,
      title: 'Lưu giữ kỷ niệm trọn đời',
      desc: 'Website cưới như một cuốn nhật ký số lung linh lưu giữ trọn vẹn hình ảnh cưới và lời chúc phúc mãi mãi.',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Romantic Couple Visual */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-romantic-lg border border-rose-border aspect-[4/4.3]">
            <img
              src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80"
              alt="Cặp đôi hạnh phúc tạo thiệp cưới RoséWedding"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rose-dark/70 via-transparent to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md border border-white/30 px-3.5 py-1.5 rounded-full w-fit mb-3 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-pink-200" />
                <span>Hơn 10.000 đám cưới thành công</span>
              </div>
              <p className="font-serif text-xl sm:text-2xl font-bold leading-snug">
                "Chúng mình tiết kiệm hơn 5 triệu tiền in thiệp mà bạn bè ai cũng khen thiệp cực kỳ sang trọng và dễ thương!"
              </p>
              <span className="text-xs text-pink-100 mt-2">
                — Quốc Việt & Như Ý (TP. Hồ Chí Minh)
              </span>
            </div>
          </div>

          {/* Soft decorative background blob */}
          <div className="absolute -bottom-6 -left-6 w-44 h-44 bg-rose-cherry/40 rounded-full blur-2xl -z-10 pointer-events-none" />
        </div>

        {/* Right Column: 4 Core Reasons */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="inline-block text-xs font-bold tracking-wider text-rose-primary uppercase bg-rose-surface px-3.5 py-1 rounded-full border border-rose-cherry">
              Tại sao nên chọn RoséWedding
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark leading-tight">
              Giải Pháp Thiệp Cưới Hiện Đại Dành Cho Cặp Đôi 4.0
            </h2>
            <p className="text-sm sm:text-base text-rose-muted leading-relaxed">
              Thay thế những bất tiện của thiệp giấy truyền thống bằng một website cưới cá nhân hóa tinh tế, nhanh chóng và đầy cảm xúc.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {reasons.map((reason, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-4 p-4 sm:p-5 rounded-2xl bg-white border border-rose-border shadow-sm hover:shadow-romantic transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-rose-surface border border-rose-cherry/60 flex items-center justify-center shrink-0 mt-0.5">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-rose-dark">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-rose-muted mt-1 leading-relaxed">
                    {reason.desc}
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
