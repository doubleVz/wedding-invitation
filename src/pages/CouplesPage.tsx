import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Eye, Heart, Sparkles, Filter, Palette } from 'lucide-react';
import { SEED_COUPLES, SEED_TEMPLATES } from '../lib/seedData';

export const CouplesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortFilter, setSortFilter] = useState<'newest' | 'upcoming' | 'views'>('newest');

  const getTemplateName = (code?: string) => {
    if (!code) return 'Hồng Pastel';
    const found = SEED_TEMPLATES.find((t) => t.code === code);
    return found ? found.name : code;
  };

  const formatWeddingDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  };

  const filteredCouples = SEED_COUPLES.filter((c) => {
    const fullNameGroom = c.groom_info?.full_name || c.groom_name;
    const fullNameBride = c.bride_info?.full_name || c.bride_name;
    const query = searchTerm.toLowerCase();
    return (
      c.groom_name.toLowerCase().includes(query) ||
      c.bride_name.toLowerCase().includes(query) ||
      fullNameGroom.toLowerCase().includes(query) ||
      fullNameBride.toLowerCase().includes(query) ||
      (c.template_code || '').toLowerCase().includes(query)
    );
  }).sort((a, b) => {
    if (sortFilter === 'views') {
      return (b.view_count || 0) - (a.view_count || 0);
    }
    if (sortFilter === 'upcoming') {
      return new Date(a.wedding_date).getTime() - new Date(b.wedding_date).getTime();
    }
    // newest: sort by created_at desc
    return (
      new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center text-xs font-bold tracking-wider text-rose-primary uppercase bg-rose-surface px-3.5 py-1 rounded-full border border-rose-cherry">
          <Heart className="w-3.5 h-3.5 mr-1.5 fill-rose-primary" />
          Khoảnh khắc tình yêu
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Cặp Đôi Đã Tạo Thiệp Cưới
        </h1>
        <p className="text-sm sm:text-base text-rose-muted">
          Chiêm ngưỡng những trang thiệp cưới và website tình yêu thực tế được các cặp đôi thiết kế trên nền tảng RoséWedding.
        </p>
      </div>

      {/* Search & Quick Filters */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-rose-border shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-rose-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm theo tên Cô dâu hoặc Chú rể..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-rose-border/80 focus:border-rose-primary focus:ring-2 focus:ring-rose-cherry/50 text-sm text-rose-dark outline-none transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-start md:justify-end">
          <Filter className="w-4 h-4 text-rose-muted hidden sm:inline mr-1" />
          {[
            { id: 'newest', label: 'Mới nhất' },
            { id: 'upcoming', label: 'Sắp diễn ra' },
            { id: 'views', label: 'Nhiều lượt xem' },
          ].map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setSortFilter(filter.id as 'newest' | 'upcoming' | 'views')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                sortFilter === filter.id
                  ? 'bg-rose-primary text-white shadow-sm shadow-rose-primary/20'
                  : 'bg-rose-surface text-rose-dark hover:bg-rose-cherry/40'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Couples Grid: 1-2 cols mobile, 3 cols desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCouples.map((couple) => (
          <div
            key={couple.id}
            className="bg-white rounded-3xl overflow-hidden border border-rose-border shadow-romantic hover:shadow-romantic-lg transition-all duration-300 group flex flex-col hover:-translate-y-1"
          >
            {/* 3:4 Portrait Cover Image */}
            <div className="relative aspect-[3/4] overflow-hidden bg-rose-surface">
              <img
                src={couple.cover_image_url}
                alt={`${couple.groom_name} & ${couple.bride_name}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

              {/* Template Code Pill */}
              <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-rose-primary shadow-sm border border-rose-border">
                {couple.template_code}
              </div>

              {/* View Count Pill */}
              <div className="absolute bottom-3.5 right-3.5 bg-black/55 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center">
                <Eye className="w-3.5 h-3.5 mr-1.5 text-pink-200" />
                {couple.view_count.toLocaleString('vi-VN')} lượt xem
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-rose-dark group-hover:text-rose-primary transition-colors">
                  {couple.groom_name} & {couple.bride_name}
                </h3>

                <div className="mt-2 space-y-1.5 text-xs text-rose-muted">
                  <p className="flex items-center font-medium">
                    <Calendar className="w-3.5 h-3.5 mr-2 text-rose-primary shrink-0" />
                    Ngày cưới: {formatWeddingDate(couple.wedding_date)}
                  </p>
                  <p className="flex items-center">
                    <Palette className="w-3.5 h-3.5 mr-2 text-rose-primary shrink-0" />
                    <span className="truncate">Mẫu: {getTemplateName(couple.template_code)}</span>
                  </p>
                </div>

                {couple.opening_message && (
                  <p className="text-xs text-rose-muted/90 mt-3 line-clamp-2 italic leading-relaxed">
                    "{couple.opening_message}"
                  </p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-rose-border flex items-center justify-between">
                <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  Đang công khai
                </span>

                <Link
                  to={`/thiep/${couple.slug}`}
                  className="inline-flex items-center px-5 py-2 rounded-full text-xs font-semibold bg-rose-primary text-white hover:bg-rose-accent transition-all shadow-sm shadow-rose-primary/20"
                >
                  <Eye className="w-3.5 h-3.5 mr-1.5" />
                  Xem thiệp
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCouples.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-rose-border">
          <Heart className="w-12 h-12 text-rose-cherry mx-auto mb-3" />
          <h3 className="text-lg font-bold text-rose-dark">Không tìm thấy cặp đôi phù hợp</h3>
          <p className="text-xs text-rose-muted mt-1">
            Vui lòng thử tìm kiếm với tên cô dâu hoặc chú rể khác
          </p>
        </div>
      )}

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-rose-surface via-rose-cherry/30 to-rose-surface p-8 rounded-3xl border border-rose-border text-center space-y-4">
        <h3 className="font-serif text-2xl font-bold text-rose-dark">
          Bạn cũng muốn sở hữu một trang thiệp cưới ngọt ngào như thế này?
        </h3>
        <p className="text-sm text-rose-muted max-w-xl mx-auto">
          Chỉ mất 5 phút khởi tạo, miễn phí hoàn toàn và sẵn sàng gửi thiệp có tên riêng đến từng người bạn!
        </p>
        <Link
          to="/kho-giao-dien"
          className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold text-white bg-rose-primary hover:bg-rose-accent shadow-md shadow-rose-primary/25 transition-all"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Khám phá và tạo thiệp ngay
        </Link>
      </div>
    </div>
  );
};
