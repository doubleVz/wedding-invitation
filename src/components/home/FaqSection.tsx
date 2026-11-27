import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Tạo thiệp cưới online trên website có mất phí không?',
      answer:
        'Bạn có thể bắt đầu hoàn toàn miễn phí với Gói FREE (sử dụng toàn bộ kho giao diện Miễn phí, tối đa 15 ảnh và 50 link khách mời). Nếu muốn mở khóa các giao diện VIP, xóa watermark và lưu giữ đến 5 năm, bạn có thể nâng cấp gói Basic (159.000đ) hoặc VIP (359.000đ) thanh toán 1 lần duy nhất.',
    },
    {
      question: 'Tôi có thể chỉnh sửa thông tin sau khi đã gửi link thiệp cho khách không?',
      answer:
        'Hoàn toàn được! Bạn có thể chỉnh sửa ngày giờ, địa điểm tiệc, thêm ảnh hoặc cập nhật thông tin ngân hàng bất kỳ lúc nào trong trang Quản lý. Mọi đường link thiệp bạn đã gửi trước đó sẽ tự động cập nhật nội dung mới ngay lập tức mà không cần gửi lại link.',
    },
    {
      question: 'Khách mời mở thiệp trên Zalo có cần cài đặt thêm ứng dụng nào không?',
      answer:
        'Không cần cài đặt bất kỳ ứng dụng nào. Thiệp cưới của RoséWedding hoạt động trực tiếp như một trang web siêu nhẹ trên trình duyệt có sẵn của Zalo, Messenger, Safari hoặc Chrome với giao diện tối ưu chuẩn Mobile-First.',
    },
    {
      question: 'Làm thế nào để gửi thiệp có ghi sẵn tên riêng của từng khách mời?',
      answer:
        'Trong phần Quản lý Khách mời, bạn chỉ cần nhập tên danh sách khách (hoặc copy từ Excel), hệ thống sẽ tự động tạo sẵn đường link cá nhân hóa có đuôi ?to=Tên+Khách kèm nút "Copy link" và "Gửi qua Zalo". Khi khách mở link sẽ thấy dòng chữ trang trọng "Trân trọng kính mời: [Tên khách]".',
    },
    {
      question: 'Thiệp cưới online được lưu trữ trong bao lâu?',
      answer:
        'Tùy theo gói bạn lựa chọn: Gói FREE lưu trữ 6 tháng, Gói BASIC lưu trữ 2 năm và Gói VIP lưu giữ kỷ niệm lên đến 5 năm với đầy đủ album ảnh và sổ lưu bút lời chúc.',
    },
    {
      question: 'Tôi có thể tắt tính năng Hộp mừng cưới QR nếu gia đình không muốn hiển thị không?',
      answer:
        'Có. Trong trình chỉnh sửa thiệp (mục Cài đặt giao diện), bạn có nút bật/tắt linh hoạt cho Hộp mừng cưới QR, Sổ lưu bút lời chúc cũng như hiệu ứng cánh hoa hồng rơi tùy theo mong muốn của gia đình.',
    },
  ];

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-2 mb-12">
        <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase bg-rose-surface px-3.5 py-1 rounded-full border border-rose-cherry">
          <HelpCircle className="w-3.5 h-3.5 mr-1.5" />
          Giải đáp thắc mắc
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Câu Hỏi Thường Gặp (FAQ)
        </h2>
        <p className="text-xs sm:text-sm text-rose-muted">
          Tất cả những điều cô dâu chú rể quan tâm trước khi bắt đầu tạo thiệp cưới trực tuyến
        </p>
      </div>

      <div className="space-y-3.5">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'border-rose-primary/50 shadow-romantic'
                  : 'border-rose-border hover:border-rose-cherry'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <span className="font-serif text-base sm:text-lg font-bold text-rose-dark">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-rose-primary shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-rose-muted leading-relaxed border-t border-rose-border/50">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
