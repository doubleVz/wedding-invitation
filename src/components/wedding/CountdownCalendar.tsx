import React, { useEffect, useState } from 'react';
import { Heart, Calendar as CalendarIcon } from 'lucide-react';

interface CountdownCalendarProps {
  weddingDate: string; // YYYY-MM-DD
  accentColor?: string;
  surfaceColor?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetDateStr: string): TimeLeft {
  const target = new Date(`${targetDateStr}T11:00:00`).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }

  const isPast = diff < 0;
  const absDiff = Math.abs(diff);

  return {
    days: Math.floor(absDiff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((absDiff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((absDiff / (1000 * 60)) % 60),
    seconds: Math.floor((absDiff / 1000) % 60),
    isPast,
  };
}

export const CountdownCalendar: React.FC<CountdownCalendarProps> = ({
  weddingDate,
  accentColor = '#E11D48',
  surfaceColor = '#FFF0F3',
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(weddingDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(weddingDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [weddingDate]);

  // Build month calendar grid for the wedding date
  const parsedDate = new Date(`${weddingDate}T00:00:00`);
  const year = Number.isNaN(parsedDate.getTime()) ? 2026 : parsedDate.getFullYear();
  const monthIndex = Number.isNaN(parsedDate.getTime()) ? 10 : parsedDate.getMonth();
  const weddingDay = Number.isNaN(parsedDate.getTime()) ? 20 : parsedDate.getDate();

  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const rawFirstDay = new Date(year, monthIndex, 1).getDay();
  const startOffset = rawFirstDay === 0 ? 6 : rawFirstDay - 1;

  const calendarCells: Array<number | null> = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  const countdownUnits = [
    { value: timeLeft.days, label: 'Ngày' },
    { value: timeLeft.hours, label: 'Giờ' },
    { value: timeLeft.minutes, label: 'Phút' },
    { value: timeLeft.seconds, label: 'Giây' },
  ];

  return (
    <section className="py-16 px-4" style={{ backgroundColor: surfaceColor }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Countdown Timer */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-5">
          <span
            className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-white border border-rose-border"
            style={{ color: accentColor }}
          >
            <CalendarIcon className="w-3.5 h-3.5 mr-1.5" />
            Save The Date
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
            {timeLeft.isPast
              ? 'Kỷ Niệm Ngày Chung Đôi'
              : 'Đếm Ngược Tới Giờ Hạnh Phúc'}
          </h2>

          <p className="text-xs sm:text-sm text-rose-muted leading-relaxed">
            {timeLeft.isPast
              ? 'Chúng mình đã chính thức về chung một nhà! Cảm ơn những lời chúc phúc tuyệt vời từ gia đình và bạn bè.'
              : 'Từng khoảnh khắc trôi qua đều đưa hai trái tim đến gần hơn với ngày trọng đại nhất cuộc đời.'}
          </p>

          <div className="grid grid-cols-4 gap-3 pt-2 max-w-md mx-auto lg:mx-0">
            {countdownUnits.map((unit, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-3 sm:p-4 border border-rose-border shadow-romantic text-center"
              >
                <p
                  className="font-serif text-2xl sm:text-3xl font-bold"
                  style={{ color: accentColor }}
                >
                  {String(unit.value).padStart(2, '0')}
                </p>
                <p className="text-[11px] font-medium text-rose-muted mt-0.5 uppercase tracking-wider">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Wedding Month Calendar Sheet */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-rose-border shadow-romantic-lg w-full max-w-sm">
            <div className="flex items-center justify-between border-b border-rose-border pb-3 mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-rose-muted font-semibold">
                  Lịch Ngày Cưới
                </p>
                <h3 className="font-serif text-xl font-bold text-rose-dark">
                  Tháng {monthIndex + 1} / {year}
                </h3>
              </div>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm"
                style={{ backgroundColor: accentColor }}
              >
                <Heart className="w-5 h-5 fill-white" />
              </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-rose-muted mb-2">
              {weekDays.map((day) => (
                <div key={day} className="py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="h-9" />;
                }

                const isWeddingDay = day === weddingDay;

                return (
                  <div
                    key={day}
                    className={`h-9 flex items-center justify-center rounded-full font-medium relative transition-all ${
                      isWeddingDay
                        ? 'text-white font-bold shadow-md scale-105'
                        : 'text-rose-dark hover:bg-rose-surface/70'
                    }`}
                    style={isWeddingDay ? { backgroundColor: accentColor } : undefined}
                  >
                    {isWeddingDay ? (
                      <div className="relative flex items-center justify-center">
                        <Heart className="w-7 h-7 fill-white/25 stroke-white/40 absolute animate-ping" />
                        <span className="relative z-10">{day}</span>
                      </div>
                    ) : (
                      day
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
