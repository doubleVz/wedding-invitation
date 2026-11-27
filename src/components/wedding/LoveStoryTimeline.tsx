import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { LoveStoryItem } from '../../types/database';

interface LoveStoryTimelineProps {
  stories: LoveStoryItem[];
  weddingDate: string;
  accentColor?: string;
}

export const LoveStoryTimeline: React.FC<LoveStoryTimelineProps> = ({
  stories,
  weddingDate,
  accentColor = '#E11D48',
}) => {
  const formattedDate = weddingDate.split('-').reverse().join('/');

  const defaultStories: LoveStoryItem[] = [
    {
      date: 'Ngày đầu gặp gỡ',
      title: 'Ánh nhìn đầu tiên',
      description:
        'Cuộc gặp gỡ tình cờ như định mệnh sắp đặt đã viết nên chương đầu tiên của câu chuyện tình yêu đẹp nhất.',
      image_url:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80',
    },
    {
      date: 'Kỷ niệm bên nhau',
      title: 'Cùng đi qua bốn mùa',
      description:
        'Những chuyến đi xa, những buổi chiều cùng sẻ chia niềm vui nỗi buồn khiến hai trái tim càng thêm gắn kết.',
      image_url:
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    },
    {
      date: formattedDate,
      title: 'Về chung một nhà',
      description:
        'Ngày thiêng liêng chúng mình nắm chặt tay nhau bước vào lễ đường, hứa hẹn một đời bình an và hạnh phúc.',
      image_url:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const items = stories && stories.length > 0 ? stories : defaultStories;

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 space-y-12">
      <div className="text-center space-y-2">
        <span
          className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-rose-surface border border-rose-border"
          style={{ color: accentColor }}
        >
          <Sparkles className="w-3.5 h-3.5 mr-1.5" />
          Hành trình yêu thương
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Câu Chuyện Tình Yêu
        </h2>
        <p className="text-xs sm:text-sm text-rose-muted">
          Từng cột mốc đáng nhớ trên chặng đường chúng mình tìm thấy nhau
        </p>
      </div>

      {/* Alternating Timeline */}
      <div className="relative">
        {/* Vertical center line on desktop, left line on mobile */}
        <div
          className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-rose-cherry/80"
          aria-hidden="true"
        />

        <div className="space-y-10">
          {items.map((story, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Heart Node Marker */}
                <div
                  className="absolute left-5 md:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full text-white flex items-center justify-center shadow-md z-10 border-4 border-white"
                  style={{ backgroundColor: accentColor }}
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                </div>

                {/* Story Card Side */}
                <div
                  className={`w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0 ${
                    isEven ? 'md:text-right' : 'md:text-left'
                  }`}
                >
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-rose-border shadow-romantic hover:shadow-romantic-lg transition-all space-y-2.5">
                    <span
                      className="inline-block px-3 py-0.5 rounded-full text-[11px] font-bold bg-rose-surface border border-rose-cherry"
                      style={{ color: accentColor }}
                    >
                      {story.date}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-rose-dark">
                      {story.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-rose-muted leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>

                {/* Photo Side */}
                <div className="w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0">
                  {story.image_url && (
                    <div className="rounded-3xl overflow-hidden border border-rose-border shadow-sm aspect-[16/10] bg-rose-surface">
                      <img
                        src={story.image_url}
                        alt={story.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
