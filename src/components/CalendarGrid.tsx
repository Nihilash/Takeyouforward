'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getHolidays, Holiday } from '../utils/holidays';
import QuickSelects from './QuickSelects';
import EventModal from './EventModal';
import styles from './CalendarGrid.module.css';

interface CalendarGridProps {
  currentDate: Date;
  setCurrentDate: React.Dispatch<React.SetStateAction<Date>>;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  setHoverDate: (date: Date | null) => void;
  onDateSelect: (date: Date) => void;
  onClearSelection: () => void;
  onSelectThisWeek: () => void;
  onSelectNext7Days: () => void;
  onSelectNext30Days: () => void;
}

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarGrid({
  currentDate,
  setCurrentDate,
  startDate,
  endDate,
  hoverDate,
  setHoverDate,
  onDateSelect,
  onClearSelection,
  onSelectThisWeek,
  onSelectNext7Days,
  onSelectNext30Days,
}: CalendarGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState(0); // 1 = right/next, -1 = left/prev
  const [festivalView, setFestivalView] = useState<'both' | 'global' | 'indian'>('both');
  const [selectedEventDate, setSelectedEventDate] = useState<Date | null>(null);

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const prevMonth = () => {
    setDirection(-1);
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };
  
  const nextMonth = () => {
    setDirection(1);
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gridRef.current?.contains(document.activeElement)) return;

      const activeEl = document.activeElement as HTMLElement;
      const day = parseInt(activeEl.dataset.day || '0', 10);
      if (!day) return;

      let nextDay = day;
      if (e.key === 'ArrowRight') nextDay = day + 1;
      else if (e.key === 'ArrowLeft') nextDay = day - 1;
      else if (e.key === 'ArrowDown') nextDay = day + 7;
      else if (e.key === 'ArrowUp') nextDay = day - 7;
      else if (e.key === 'Enter') {
        onDateSelect(new Date(currentYear, currentMonth, day));
        e.preventDefault();
        return;
      }

      if (nextDay !== day && nextDay >= 1 && nextDay <= daysInMonth) {
        e.preventDefault();
        const nextEl = gridRef.current?.querySelector(`[data-day="${nextDay}"]`) as HTMLElement;
        if (nextEl) {
          nextEl.focus();
          setHoverDate(new Date(currentYear, currentMonth, nextDay));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentYear, currentMonth, daysInMonth, onDateSelect, setHoverDate]);

  const handleDayHover = (day: number) => {
    setHoverDate(new Date(currentYear, currentMonth, day));
  };

  const resetHover = () => {
    setHoverDate(null);
  };

  const isSelected = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    if (startDate && d.getTime() === startDate.getTime()) return true;
    if (endDate && d.getTime() === endDate.getTime()) return true;
    return false;
  };

  const isDateInRange = (day: number) => {
    if (!startDate) return false;
    const d = new Date(currentYear, currentMonth, day).getTime();
    
    // Explicit selection
    if (d === startDate.getTime()) return true;
    if (endDate && d === endDate.getTime()) return true;

    // Actual range check
    if (startDate && endDate) {
      if (startDate.getTime() < endDate.getTime()) {
        return d > startDate.getTime() && d < endDate.getTime();
      } else {
         return d < startDate.getTime() && d > endDate.getTime();
      }
    }
    
    // Hover logic
    if (startDate && !endDate && hoverDate) {
      if (startDate.getTime() < hoverDate.getTime()) {
        return d > startDate.getTime() && d <= hoverDate.getTime();
      } else {
        return d >= hoverDate.getTime() && d < startDate.getTime();
      }
    }
    
    return false;
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 400 : -400,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 400 : -400,
      opacity: 0
    })
  };

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const monthKey = `${currentYear}-${currentMonth}`;

  // Helper to filter holidays based on view scope
  const getVisibleHolidays = (dateObj: Date): Holiday[] => {
    const all = getHolidays(dateObj);
    if (festivalView === 'both') return all;
    return all.filter(h => h.type === festivalView);
  };

  return (
    <div className={styles.container}>
      <QuickSelects 
        onSelectThisWeek={onSelectThisWeek}
        onSelectNext7Days={onSelectNext7Days}
        onSelectNext30Days={onSelectNext30Days}
        onClear={onClearSelection}
      />
      
      <div className={styles.header}>
        <div className={styles.viewToggles}>
          <button 
            className={`${styles.toggleBtn} ${festivalView === 'both' ? styles.activeToggle : ''}`}
            onClick={() => setFestivalView('both')}
          >All Events</button>
          <button 
            className={`${styles.toggleBtn} ${festivalView === 'global' ? styles.activeToggle : ''}`}
            onClick={() => setFestivalView('global')}
          >Global</button>
          <button 
            className={`${styles.toggleBtn} ${festivalView === 'indian' ? styles.activeToggle : ''}`}
            onClick={() => setFestivalView('indian')}
          >Indian</button>
        </div>

        <div className={styles.navigation}>
          <button onClick={prevMonth} className={styles.navButton} aria-label="Previous Month">
             &larr;
          </button>
          <span className={styles.currentMonthDisplay}>
             {currentDate.toLocaleString('default', { month: 'long' })} {currentYear}
          </span>
          <button onClick={nextMonth} className={styles.navButton} aria-label="Next Month">
             &rarr;
          </button>
        </div>
      </div>
      
      <div className={styles.sliderWrapper}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div 
            key={monthKey}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className={styles.gridContainer}
          >
            <div className={styles.grid} ref={gridRef}>
              {daysOfWeek.map((day) => (
                <div key={day} className={styles.dayOfWeek}>
                  {day}
                </div>
              ))}
              
              {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                <div key={`empty-${index}`} className={styles.emptyDay} />
              ))}
              
              {days.map((day) => {
                const selected = isSelected(day);
                const inRange = isDateInRange(day);
                const dateObj = new Date(currentYear, currentMonth, day);
                const holidays = getVisibleHolidays(dateObj);
                
                let dayClasses = styles.day;
                if (selected) dayClasses += ` ${styles.selectedDay}`;
                if (inRange && !selected) dayClasses += ` ${styles.inRangeDay}`;
                if (holidays.length > 0) dayClasses += ` ${styles.holidayDay}`;

                return (
                  <button 
                    key={day} 
                    data-day={day}
                    className={dayClasses}
                    onClick={() => {
                      onDateSelect(dateObj);
                      if (holidays.length > 0) {
                        setSelectedEventDate(dateObj);
                      }
                    }}
                    onMouseEnter={() => handleDayHover(day)}
                    onMouseLeave={resetHover}
                    aria-label={`${holidays.length ? holidays.map(h => h.name).join(', ') + ' ' : ''}${dateObj.toDateString()}`}
                  >
                    <div className={styles.dayNumber}>{day}</div>
                    {holidays.length > 0 && (
                      <div className={styles.holidayHint}>
                         <div className={styles.holidayDot} />
                         <span className={styles.holidayName}>
                           {holidays[0].name}
                         </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <EventModal 
        isOpen={selectedEventDate !== null} 
        onClose={() => setSelectedEventDate(null)} 
        date={selectedEventDate} 
        events={selectedEventDate ? getVisibleHolidays(selectedEventDate) : []} 
      />
    </div>
  );
}
