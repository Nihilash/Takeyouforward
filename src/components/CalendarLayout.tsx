'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastAverageColor } from 'fast-average-color';
import { useCalendarRange } from '../hooks/useCalendarRange';
import styles from './CalendarLayout.module.css';
import CalendarGrid from './CalendarGrid';
import Notes from './Notes';

const getHeroImageForMonth = (month: number) => {
  const images = [
    '/jan_hero.png',
    '/feb_hero.png',
    '/mar_hero.png',
    '/apr_hero.png',
    '/may_hero.png',
    '/jun_hero.png',
    '/jul_hero.png',
    '/aug_hero.png',
    '/sep_hero.png',
    '/oct_hero.png',
    '/nov_hero.png',
    '/dec_hero.png'
  ];
  return images[month];
};

const adjustColor = (color: string, amount: number) => {
    return '#' + color.replace(/^#/, '').replace(/../g, color => ('0'+Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
}

export default function CalendarLayout() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [accentColor, setAccentColor] = useState('#ff6b6b'); // default red
  
  const {
    startDate,
    endDate,
    hoverDate,
    setHoverDate,
    selectDate,
    clearSelection,
    selectThisWeek,
    selectNext7Days,
    selectNext30Days,
    isMounted
  } = useCalendarRange();

  const heroImagePath = getHeroImageForMonth(currentDate.getMonth());
  const facRef = useRef<FastAverageColor | null>(null);

  useEffect(() => {
    if (!facRef.current) {
        facRef.current = new FastAverageColor();
    }
    
    // Create an image element to get color safely
    const img = document.createElement('img');
    img.src = heroImagePath;
    img.crossOrigin = "Anonymous";
    img.onload = () => {
       facRef.current?.getColorAsync(img)
        .then(color => {
           setAccentColor(color.hex);
        })
        .catch(e => {
            console.error('Failed to get average color', e);
        });
    }
  }, [heroImagePath]);

  if (!isMounted) return null;

  const currentMonthKey = `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
  const currentRangeKey = startDate ? 
    `${startDate.toISOString().split('T')[0]}_${endDate ? endDate.toISOString().split('T')[0] : 'open'}` 
    : undefined;

  const dynamicStyle = {
    '--accent-color': accentColor,
    '--accent-hover': adjustColor(accentColor, -20),
  } as React.CSSProperties;

  return (
    <main className={styles.pageWrapper} style={dynamicStyle}>
      <AnimatePresence mode="wait">
        <motion.img 
          key={`bg-${heroImagePath}`}
          src={heroImagePath} 
          alt=""
          className={styles.pageBackgroundImage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>
      <div className={styles.pageBackgroundOverlay} />

      <div className={`${styles.layoutContainer} glass`}>
        <div className={styles.heroSection}>
          <div className={styles.imageWrapper}>
          <AnimatePresence mode="wait">
            <motion.img 
              key={heroImagePath}
              src={heroImagePath} 
              alt="Calendar Hero Art"
              className={styles.heroImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>
          <div className={styles.imageOverlay}>
            <h1 className={styles.monthHeader}>
              {currentDate.toLocaleString('default', { month: 'long' })}
            </h1>
            <p className={styles.yearSubHeader}>{currentDate.getFullYear()}</p>
          </div>
        </div>
        <div className={styles.notesSection}>
           <Notes 
            monthKey={currentMonthKey} 
            rangeKey={currentRangeKey}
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
          onDateSelect={selectDate}
          onClearSelection={clearSelection}
          onSelectThisWeek={selectThisWeek}
          onSelectNext7Days={selectNext7Days}
          onSelectNext30Days={selectNext30Days}
        />
      </div>
      </div>
    </main>
  );
}
