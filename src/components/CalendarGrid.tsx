'use client';

import React from 'react';
import styles from './CalendarGrid.module.css';

interface CalendarGridProps {
  currentDate: Date;
  setCurrentDate: React.Dispatch<React.SetStateAction<Date>>;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  setHoverDate: React.Dispatch<React.SetStateAction<Date | null>>;
  onDateSelect: (date: Date) => void;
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
}: CalendarGridProps) {
  
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const prevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };
  
  const nextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };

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
    
    // Exact match (often covered by isSelected, but good for safety)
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

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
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
      
      <div className={styles.grid}>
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
          
          let dayClasses = styles.day;
          if (selected) dayClasses += ` ${styles.selectedDay}`;
          if (inRange && !selected) dayClasses += ` ${styles.inRangeDay}`;

          return (
            <div 
              key={day} 
              className={dayClasses}
              onClick={() => onDateSelect(new Date(currentYear, currentMonth, day))}
              onMouseEnter={() => handleDayHover(day)}
              onMouseLeave={resetHover}
            >
              <div className={styles.dayNumber}>{day}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
