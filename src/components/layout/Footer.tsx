import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, Clock, MapPin, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-rose-border pt-16 pb-12 mt-20 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-rose-surface/60 to-transparent -z-10 blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Cột 1: Giới thiệu thương hiệu */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-primary to-rose-accent flex items-center justify-center text-white shadow-md shadow-rose-primary/20">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-rose-dark">
                Rosé<span className="text-rose-primary">Wedding</span>
              </span>
            </Link>
            
            <p className="text-sm text-rose-muted leading-relaxed">
              Nền tảng tạo thiệp cưới online & website cưới độc đáo trong 5 phút. Lưu giữ trọn vẹn từng khoảnh khắc hạnh phúc và chia sẻ lời mời lãng mạn tới mọi người thân yêu.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-rose-muted">
              <span className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-rose-surface text-rose-primary border border-rose-cherry">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                Hạnh phúc khởi đầu từ đây
              </span>
            </div>
          </div>

          {/* Cột 2: Điều hướng 5 Tab chính */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-rose-dark tracking-wide">
              Khám Phá
            </h3>
            <ul className="space-y-2.5 text-sm text-rose-muted">
              <li>
                <Link to="/" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/cap-doi-da-tao" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Cặp đôi đã tạo
                </Link>
              </li>
              <li>
                <Link to="/kho-giao-dien" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Kho giao diện VIP & Free
                </Link>
              </li>
              <li>
                <Link to="/bang-gia" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Bảng giá & So sánh gói
                </Link>
              </li>
              <li>
                <Link to="/dang-nhap" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Đăng nhập / Đăng ký
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Chính sách & Tiện ích */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-rose-dark tracking-wide">
              Hỗ Trợ & Chính Sách
            </h3>
            <ul className="space-y-2.5 text-sm text-rose-muted">
              <li>
                <a href="#faq" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Câu hỏi thường gặp (FAQ)
                </a>
              </li>
              <li>
                <a href="#quy-trinh" className="hover:text-rose-primary transition-colors flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-cherry mr-2" />
                  Hướng dẫn 4 bước tạo thiệp
                </a>
              </li>
              <li>
                <span className="flex items-center text-rose-muted cursor-default">
                  <ShieldCheck className="w-4 h-4 mr-1.5 text-green-600" />
                  Bảo mật thông tin khách mời
                </span>
              </li>
              <li>
                <span className="text-xs text-rose-muted block pt-1 leading-normal">
                  Hỗ trợ tích hợp mã QR ngân hàng riêng & xác nhận tham dự (RSVP) tức thì.
                </span>
              </li>
            </ul>
          </div>

          {/* Cột 4: Thông tin liên hệ & Hỗ trợ */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-rose-dark tracking-wide">
              Tư Vấn Trực Tuyến
            </h3>
            <ul className="space-y-3 text-sm text-rose-muted">
              <li className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-rose-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-rose-dark">0988 123 456 / 1900 8888</p>
                  <p className="text-xs text-rose-muted">Hỗ trợ 24/7 qua điện thoại</p>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <MessageCircle className="w-4 h-4 text-rose-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-rose-dark">Zalo: RoséWedding OA</p>
                  <p className="text-xs text-rose-muted">Phản hồi trong 5 phút</p>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Mail className="w-4 h-4 text-rose-primary shrink-0 mt-0.5" />
                <span>hotro@rosewedding.vn</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-rose-primary shrink-0 mt-0.5" />
                <span>8:00 - 22:00 (Hàng ngày kể cả Lễ, Tết)</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-rose-primary shrink-0 mt-0.5" />
                <span className="text-xs leading-normal">Tòa nhà Rosé, 123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Thanh bản quyền chân trang */}
        <div className="pt-8 mt-8 border-t border-rose-border flex flex-col sm:flex-row items-center justify-between text-xs text-rose-muted gap-4">
          <p>
            © 2026 <span className="font-semibold text-rose-dark">RoséWedding</span>. Tất cả quyền được bảo lưu. Triển khai mượt mà trên GitHub Pages.
          </p>
          <div className="flex items-center space-x-1">
            <span>Thiết kế với tình yêu trọn vẹn</span>
            <Heart className="w-3.5 h-3.5 text-rose-primary fill-rose-primary mx-1" />
            <span>cho ngày hạnh phúc</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
