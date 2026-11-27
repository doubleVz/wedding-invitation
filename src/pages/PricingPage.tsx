import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, X, Crown, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const PricingPage: React.FC = () => {
  const { user, goToCreateWedding } = useAuth();
  const navigate = useNavigate();

  const handlePlanSelect = () => {
    if (user) {
      navigate('/quan-ly');
    } else {
      void goToCreateWedding();
    }
  };

  const comparisonRows = [
    { name: 'Thời hạn lưu trữ website', free: '6 tháng', basic: '2 năm', vip: '5 năm' },
    { name: 'Kho giao diện sử dụng', free: 'Mẫu Miễn phí', basic: 'Mẫu Free + Basic', vip: 'Toàn bộ mẫu VIP & Free' },
    { name: 'Số lượng ảnh trong Album', free: '15 ảnh', basic: '60 ảnh', vip: '500 ảnh' },
    { name: 'Nhúng Video cưới YouTube', free: false, basic: true, vip: true },
    { name: 'Link mời cá nhân hóa tên khách', free: 'Tối đa 50 khách', basic: 'Tối đa 300 khách', vip: 'Không giới hạn' },
    { name: 'Sổ lưu bút lời chúc online', free: false, basic: true, vip: true },
    { name: 'Form xác nhận tham dự (RSVP)', free: false, basic: true, vip: true },
    { name: 'Hộp mừng cưới QR Code', free: true, basic: true, vip: true },
    { name: 'Nhạc nền tự động', free: 'Nhạc mặc định', basic: 'Thư viện 20+ bài', vip: 'Tự tải lên MP3 riêng' },
    { name: 'Hiệu ứng cánh hoa / trái tim rơi', free: false, basic: true, vip: true },
    { name: 'Xóa logo/watermark chân trang', free: false, basic: true, vip: true },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase bg-rose-surface px-3.5 py-1 rounded-full border border-rose-cherry">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-rose-primary" />
          Bảng giá dịch vụ
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Đầu Tư Nhỏ Cho Hạnh Phúc To Lớn
        </h1>
        <p className="text-sm sm:text-base text-rose-muted">
          Thanh toán 1 lần duy nhất, không phát sinh chi phí ẩn. Hỗ trợ tận tâm cho ngày trọng đại của bạn.
        </p>
      </div>

      {/* Phần 1: 3 Thẻ Gói Dịch Vụ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-2">
        {/* Gói FREE (Khởi đầu) */}
        <div className="bg-white rounded-3xl p-8 border border-rose-border shadow-romantic flex flex-col justify-between">
          <div className="space-y-4">
            <span className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-rose-surface text-rose-muted">
              Khởi đầu
            </span>
            <h3 className="font-serif text-2xl font-bold text-rose-dark">Gói FREE</h3>
            <p className="text-xs text-rose-muted">
              Trải nghiệm tạo thiệp cưới online cơ bản.
            </p>
            <div className="pt-2">
              <span className="font-serif text-4xl font-bold text-rose-dark">0đ</span>
              <span className="text-xs text-rose-muted ml-2">*(Thời hạn 6 tháng)*</span>
            </div>

            <ul className="space-y-3 text-sm text-rose-dark pt-4 border-t border-rose-border/60">
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Dùng toàn bộ giao diện Miễn phí</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Tối đa 15 ảnh album</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Tối đa 50 link khách mời cá nhân hóa</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Bản đồ chỉ đường, đồng hồ đếm ngược</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Hộp mừng cưới QR cơ bản (có watermark nhỏ)</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => void goToCreateWedding()}
            className="mt-8 block w-full text-center py-3 px-4 rounded-full text-sm font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 transition-colors"
          >
            Bắt đầu miễn phí
          </button>
        </div>

        {/* Gói BASIC (Tiết kiệm) */}
        <div className="bg-white rounded-3xl p-8 border border-rose-border shadow-romantic flex flex-col justify-between">
          <div className="space-y-4">
            <span className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-rose-surface text-rose-primary border border-rose-cherry">
              Tiết kiệm
            </span>
            <h3 className="font-serif text-2xl font-bold text-rose-dark">Gói BASIC</h3>
            <p className="text-xs text-rose-muted">
              Đầy đủ tính năng tương tác cho đám cưới trọn vẹn.
            </p>
            <div className="pt-2">
              <span className="font-serif text-4xl font-bold text-rose-primary">159.000đ</span>
              <span className="text-xs text-rose-muted ml-2 block sm:inline mt-1">
                (Thời hạn 2 năm — Thanh toán 1 lần)
              </span>
            </div>

            <ul className="space-y-3 text-sm text-rose-dark pt-4 border-t border-rose-border/60">
              <li className="flex items-start font-medium">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Mở khóa giao diện Basic & Free</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Tối đa 60 ảnh album + Video YouTube</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Tối đa 300 link khách mời</span>
              </li>
              <li className="flex items-start font-medium text-rose-primary">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Mở khóa Sổ lưu bút & Xác nhận tham dự (RSVP)</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Chọn nhạc nền thư viện 20+ bài</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-rose-primary mr-2.5 shrink-0 mt-0.5" />
                <span>Xóa bỏ quảng cáo / watermark</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={handlePlanSelect}
            className="mt-8 block w-full text-center py-3 px-4 rounded-full text-sm font-semibold text-rose-primary bg-rose-surface hover:bg-rose-cherry/40 border border-rose-border transition-colors"
          >
            Chọn gói Basic
          </button>
        </div>

        {/* Gói VIP (Trọn vẹn - Phổ biến nhất) */}
        <div className="bg-white rounded-3xl p-8 border-2 border-rose-primary/60 ring-2 ring-amber-300/60 shadow-xl shadow-rose-primary/10 flex flex-col justify-between relative transform md:-translate-y-2">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-primary via-rose-accent to-amber-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md flex items-center whitespace-nowrap">
            <Crown className="w-3.5 h-3.5 mr-1.5" />
            Phổ biến nhất
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                Trọn vẹn VIP
              </span>
              <span className="text-xs text-rose-muted line-through">450.000đ</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-rose-dark">Gói VIP</h3>
            <p className="text-xs text-rose-muted">
              Đẳng cấp, không giới hạn và lưu giữ kỷ niệm dài lâu.
            </p>
            <div className="pt-2">
              <span className="font-serif text-4xl font-bold text-amber-600">359.000đ</span>
              <span className="text-xs text-rose-muted ml-2 block sm:inline mt-1">
                (Thời hạn 5 năm)
              </span>
            </div>

            <ul className="space-y-3 text-sm text-rose-dark pt-4 border-t border-rose-border/60">
              <li className="flex items-start font-semibold text-amber-800">
                <Crown className="w-4 h-4 text-amber-500 mr-2.5 shrink-0 mt-0.5" />
                <span>Mở khóa toàn bộ Kho giao diện VIP</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-amber-600 mr-2.5 shrink-0 mt-0.5" />
                <span>Tối đa 500 ảnh chất lượng cao + nhúng Video cưới</span>
              </li>
              <li className="flex items-start font-medium">
                <Check className="w-4 h-4 text-amber-600 mr-2.5 shrink-0 mt-0.5" />
                <span>Không giới hạn số lượng khách mời</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-amber-600 mr-2.5 shrink-0 mt-0.5" />
                <span>Tải lên nhạc nền MP3 riêng</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-amber-600 mr-2.5 shrink-0 mt-0.5" />
                <span>Tùy chỉnh bảng màu & hiệu ứng hoa rơi</span>
              </li>
              <li className="flex items-start">
                <Check className="w-4 h-4 text-amber-600 mr-2.5 shrink-0 mt-0.5" />
                <span>Hỗ trợ cài đặt ưu tiên 24/7</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={handlePlanSelect}
            className="mt-8 block w-full text-center py-3.5 px-4 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rose-primary to-amber-500 hover:from-rose-accent hover:to-amber-600 shadow-md shadow-rose-primary/25 transition-all"
          >
            Nâng cấp VIP ngay
          </button>
        </div>
      </div>

      {/* Phần 2: Bảng So Sánh Chi Tiết Tính Năng */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose-border shadow-romantic space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-rose-dark">
            Bảng So Sánh Chi Tiết Tính Năng
          </h2>
          <p className="text-xs sm:text-sm text-rose-muted">
            Đối chiếu rõ ràng từng quyền lợi giữa các gói FREE, BASIC và VIP
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[600px]">
            <thead>
              <tr className="border-b-2 border-rose-border">
                <th className="py-4 px-4 font-bold text-rose-dark">Tính năng</th>
                <th className="py-4 px-4 font-bold text-rose-dark text-center">FREE (0đ)</th>
                <th className="py-4 px-4 font-bold text-rose-primary text-center">BASIC (159k)</th>
                <th className="py-4 px-4 font-bold text-amber-600 text-center bg-amber-50/40 rounded-t-xl">
                  VIP (359k)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rose-border/60">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-rose-surface/35 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-rose-dark">{row.name}</td>

                  <td className="py-3.5 px-4 text-center text-xs text-rose-muted">
                    {typeof row.free === 'boolean' ? (
                      row.free ? (
                        <Check className="w-4 h-4 text-rose-primary mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 mx-auto" />
                      )
                    ) : (
                      row.free
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-center text-xs text-rose-dark font-medium">
                    {typeof row.basic === 'boolean' ? (
                      row.basic ? (
                        <Check className="w-4 h-4 text-rose-primary mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 mx-auto" />
                      )
                    ) : (
                      row.basic
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-center text-xs text-amber-700 font-bold bg-amber-50/40">
                    {typeof row.vip === 'boolean' ? (
                      row.vip ? (
                        <Check className="w-4 h-4 text-amber-600 mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 mx-auto" />
                      )
                    ) : (
                      row.vip
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
