import React from 'react';
import { PenLine } from 'lucide-react';
import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrapper}>
        <PenLine className={styles.icon} size={32} />
      </div>
      <h4 className={styles.title}>No notes yet</h4>
      <p className={styles.subtitle}>Select a date range or start typing to add memos for this month.</p>
    </div>
  );
}
