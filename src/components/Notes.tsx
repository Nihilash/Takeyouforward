'use client';

import React, { useState, useEffect } from 'react';
import styles from './Notes.module.css';

interface NotesProps {
  monthKey: string;
}

export default function Notes({ monthKey }: NotesProps) {
  const [noteContent, setNoteContent] = useState('');
  
  useEffect(() => {
    // Load notes for the current month
    const saved = localStorage.getItem(`calendar_notes_${monthKey}`);
    if (saved) {
      setNoteContent(saved);
    } else {
      setNoteContent('');
    }
  }, [monthKey]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value;
    setNoteContent(newVal);
    localStorage.setItem(`calendar_notes_${monthKey}`, newVal);
  };

  return (
    <div className={styles.notesContainer}>
      <div className={styles.notesHeader}>
        <h3 className={styles.title}>Monthly Notes</h3>
        <div className={styles.pinIcon}>📌</div>
      </div>
      <textarea
        className={styles.textArea}
        value={noteContent}
        onChange={handleNoteChange}
        placeholder="Jot down your monthly memos, goals, or important events here..."
      />
    </div>
  );
}
