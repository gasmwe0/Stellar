import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function CustomCalendar({ value, onChange }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // min = tomorrow
  const minDate = new Date(today);
  minDate.setDate(minDate.getDate() + 1);

  const initDate = value ? new Date(value + 'T00:00:00') : minDate;

  const [viewYear, setViewYear] = useState(initDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initDate.getMonth());

  const selected = value ? new Date(value + 'T00:00:00') : null;

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  // pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  const dayDate = (d) => new Date(viewYear, viewMonth, d);

  const isDisabled = (d) => !d || dayDate(d) < minDate;
  const isSelected = (d) => {
    if (!d || !selected) return false;
    const dd = dayDate(d);
    return (
      dd.getFullYear() === selected.getFullYear() &&
      dd.getMonth() === selected.getMonth() &&
      dd.getDate() === selected.getDate()
    );
  };
  const isToday = (d) => {
    if (!d) return false;
    const dd = dayDate(d);
    return (
      dd.getFullYear() === today.getFullYear() &&
      dd.getMonth() === today.getMonth() &&
      dd.getDate() === today.getDate()
    );
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewYear((y) => y - 1); setViewMonth(11); }
    else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewYear((y) => y + 1); setViewMonth(0); }
    else setViewMonth((m) => m + 1);
  };

  const canGoPrev = () => {
    const prev = new Date(viewYear, viewMonth - 1, 1);
    const minMonth = new Date(minDate.getFullYear(), minDate.getMonth(), 1);
    return prev >= minMonth;
  };

  const handleSelect = (d) => {
    if (isDisabled(d)) return;
    const dd = dayDate(d);
    // format as YYYY-MM-DD
    const y = dd.getFullYear();
    const m = String(dd.getMonth() + 1).padStart(2, '0');
    const day = String(dd.getDate()).padStart(2, '0');
    onChange(`${y}-${m}-${day}`);
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-blush-100 shadow-sm select-none">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-blush-500 to-blush-600">
        <button
          onClick={prevMonth}
          disabled={!canGoPrev()}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="font-serif text-white font-semibold text-base tracking-wide">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 bg-blush-50/80 border-b border-blush-100">
        {DAYS.map((d) => (
          <div key={d} className="text-center py-2 text-xs font-sans font-bold text-blush-400 tracking-wide">
            {d}
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 bg-white p-2 gap-y-1">
        {cells.map((day, i) => (
          <div key={i} className="flex items-center justify-center h-9">
            {day && (
              <button
                onClick={() => handleSelect(day)}
                disabled={isDisabled(day)}
                className={`
                  w-9 h-9 rounded-full text-sm font-sans font-medium transition-all duration-200
                  ${isSelected(day)
                    ? 'bg-gradient-to-br from-blush-400 to-blush-600 text-white shadow-glow scale-105 font-bold'
                    : isToday(day)
                    ? 'ring-2 ring-gold-400 text-gray-800 hover:bg-blush-50 font-semibold'
                    : isDisabled(day)
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-blush-100 hover:text-blush-600 cursor-pointer'
                  }
                `}
              >
                {day}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Selected display */}
      {selected && (
        <div className="px-4 py-2.5 bg-blush-50 border-t border-blush-100 flex items-center justify-between">
          <span className="font-sans text-xs text-gray-400">Selected date</span>
          <span className="font-sans font-semibold text-blush-600 text-sm">
            {selected.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>
      )}
    </div>
  );
}
