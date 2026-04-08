'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './CalendarLayout.module.css';
import CalendarGrid from './CalendarGrid';
import Notes from './Notes';

export default function CalendarLayout() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Date Range state
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  
  // Ensure we only render components depending on localstorage after mount
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleDateSelect = (date: Date) => {
    if (!startDate) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    } else {
      setStartDate(date);
      setEndDate(null);
    }
  };

  if (!isMounted) return null;

  return (
    <div className={`${styles.layoutContainer} glass`}>
      <div className={styles.heroSection}>
        <div className={styles.imageWrapper}>
          <Image 
            src="/hero.png" 
            alt="Calendar Hero Art" 
            fill 
            className={styles.heroImage}
            priority
          />
          <div className={styles.imageOverlay}>
            <h1 className={styles.monthHeader}>
              {currentDate.toLocaleString('default', { month: 'long' })}
            </h1>
            <p className={styles.yearSubHeader}>{currentDate.getFullYear()}</p>
          </div>
        </div>
        <div className={styles.notesSection}>
           <Notes 
            monthKey={`${currentDate.getFullYear()}-${currentDate.getMonth()}`} 
           />
        </div>
      </div>
      
      <div className={styles.calendarSection}>
        <CalendarGrid 
          currentDate={currentDate}
          setCurrentDate={setCurrentDate}
          startDate={startDate}
          endDate={endDate}
          hoverDate={hoverDate}
          setHoverDate={setHoverDate}
          onDateSelect={handleDateSelect}
        />
      </div>
    </div>
  );
}
