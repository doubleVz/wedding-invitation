import React from 'react';
import {
  Smartphone,
  UserCheck,
  CheckCircle2,
  QrCode,
  BookOpen,
  Heart,
  Calendar,
  Music,
} from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Smartphone className="w-6 h-6 text-rose-primary" />,
      title: 'Thiệp mời chuẩn Mobile-First',
      desc: 'Hiển thị mượt mà trên mọi điện thoại khi khách mở trực tiếp từ Zalo hoặc Messenger.',
    },
    {
      icon: <UserCheck className="w-6 h-6 text-rose-primary" />,
      title: 'Cá nhân hóa tên từng khách mời',
      desc: 'Tự động hiển thị "Trân trọng kính mời: [Tên khách]" trang trọng theo từng đường link riêng.',
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-rose-primary" />,
      title: 'Xác nhận tham dự (RSVP)',
      desc: 'Khách mời dễ dàng xác nhận tham dự và số người đi cùng ngay trên thiệp cưới.',
    },
    {
      icon: <QrCode className="w-6 h-6 text-rose-primary" />,
      title: 'Hộp mừng cưới QR Code',
      desc: 'Tích hợp mã QR ngân hàng riêng của Cô dâu & Chú rể giúp khách mừng cưới tiện lợi.',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-rose-primary" />,
      title: 'Sổ lưu bút trực tuyến',
      desc: 'Lưu giữ hàng ngàn lời chúc phúc ý nghĩa từ bạn bè, người thân ở xa và gần.',
    },
    {
      icon: <Heart className="w-6 h-6 text-rose-primary" />,
      title: 'Album ảnh & Câu chuyện tình yêu',
      desc: 'Trình chiếu bộ ảnh cưới sắc nét cùng timeline hành trình yêu đầy cảm xúc.',
    },
    {
      icon: <Calendar className="w-6 h-6 text-rose-primary" />,
      title: 'Đếm ngược & Bản đồ chỉ đường',
      desc: 'Đồng hồ đếm ngược tới giờ G và nút mở trực tiếp Google Maps tới nhà hàng tiệc cưới.',
    },
    {
      icon: <Music className="w-6 h-6 text-rose-primary" />,
      title: 'Nhạc nền lãng mạn',
      desc: 'Phát nhạc không lời du dương đầy cảm xúc ngay khi khách mở trang thiệp cưới.',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span className="inline-block text-xs font-bold tracking-wider text-rose-primary uppercase bg-rose-surface px-3.5 py-1 rounded-full border border-rose-cherry">
          Tính năng nổi bật
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Mọi Tiện Ích Hoàn Hảo Cho Ngày Trọng Đại
        </h2>
        <p className="text-rose-muted text-sm sm:text-base">
          Không chỉ là một tấm thiệp mời, đây là website kỷ niệm lưu giữ câu chuyện tình yêu và kết nối mọi vị khách quý.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl border border-rose-border shadow-romantic hover:shadow-romantic-lg transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-surface border border-rose-border flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-rose-cherry/40 transition-all">
              {item.icon}
            </div>
            <h3 className="font-serif text-lg font-bold text-rose-dark mb-2 group-hover:text-rose-primary transition-colors">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-rose-muted leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
