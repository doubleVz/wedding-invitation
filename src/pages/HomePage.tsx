import React, { useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { FeaturesSection } from '../components/home/FeaturesSection';
import { CouplesCarousel } from '../components/home/CouplesCarousel';
import { TrendingCarousel } from '../components/home/TrendingCarousel';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { HowItWorks } from '../components/home/HowItWorks';
import { FaqSection } from '../components/home/FaqSection';
import { ContactSection } from '../components/home/ContactSection';
import { PreviewModal } from '../components/templates/PreviewModal';
import { Template } from '../types/database';
import { useAuth } from '../context/AuthContext';

export const HomePage: React.FC = () => {
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const { handleCreateWithTemplate } = useAuth();

  return (
    <div className="space-y-20 md:space-y-24 pb-12">
      {/* Phân khu 1: Hero Banner */}
      <HeroSection />

      {/* Phân khu 2: Tính năng nổi bật */}
      <FeaturesSection />

      {/* Phân khu 3: Danh sách ngang Các cặp đôi đã tạo */}
      <CouplesCarousel />

      {/* Phân khu 4: Danh sách ngang Top Giao diện thịnh hành */}
      <TrendingCarousel
        onPreview={(tpl) => setPreviewTemplate(tpl)}
        onCreate={(tpl) => handleCreateWithTemplate(tpl)}
      />

      {/* Phân khu 5: Tại sao nên chọn Website này */}
      <WhyChooseUs />

      {/* Phân khu 6: Cách thực hiện (Sơ đồ 4 bước) */}
      <HowItWorks />

      {/* Phân khu 7: Câu hỏi thường gặp (FAQ Accordion) */}
      <FaqSection />

      {/* Phân khu 8: Thông tin liên hệ & Form hỗ trợ */}
      <ContactSection />

      {/* Modal Xem trước mẫu thiệp */}
      <PreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={(tpl) => handleCreateWithTemplate(tpl)}
      />
    </div>
  );
};
