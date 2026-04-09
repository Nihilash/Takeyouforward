import React from 'react';
import { CalendarDays, CalendarRange, RotateCcw } from 'lucide-react';
import styles from './QuickSelects.module.css';

interface QuickSelectsProps {
  onSelectThisWeek: () => void;
  onSelectNext7Days: () => void;
  onSelectNext30Days: () => void;
  onClear: () => void;
}

export default function QuickSelects({
  onSelectThisWeek,
  onSelectNext7Days,
  onSelectNext30Days,
  onClear,
}: QuickSelectsProps) {
  return (
    <div className={styles.container}>
      <button className={styles.pill} onClick={onSelectThisWeek}>
        <CalendarDays size={14} className={styles.icon} />
        This Week
      </button>
      <button className={styles.pill} onClick={onSelectNext7Days}>
        <CalendarRange size={14} className={styles.icon} />
        Next 7 Days
      </button>
      <button className={styles.pill} onClick={onSelectNext30Days}>
        <CalendarRange size={14} className={styles.icon} />
        Next 30 Days
      </button>
      <button className={`${styles.pill} ${styles.clearPill}`} onClick={onClear}>
        <RotateCcw size={14} className={styles.icon} />
        Clear
      </button>
    </div>
  );
}
