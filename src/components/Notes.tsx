'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Pin, Edit3, Eye, List, Bold, Italic } from 'lucide-react';
import EmptyState from './EmptyState';
import styles from './Notes.module.css';

interface NotesProps {
  monthKey: string;
  rangeKey?: string; // To allow notes specific to a date range
}

export default function Notes({ monthKey, rangeKey }: NotesProps) {
  const [noteContent, setNoteContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const storageKey = rangeKey ? `calendar_notes_${rangeKey}` : `calendar_notes_${monthKey}`;

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setNoteContent(saved);
    } else {
      setNoteContent('');
    }
  }, [storageKey]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = e.target.value;
    setNoteContent(newVal);
    localStorage.setItem(storageKey, newVal);
  };

  const insertText = (before: string, after: string = '') => {
    if (!textAreaRef.current) return;
    const start = textAreaRef.current.selectionStart;
    const end = textAreaRef.current.selectionEnd;
    const text = textAreaRef.current.value;
    const newText = text.substring(0, start) + before + text.substring(start, end) + after + text.substring(end);
    
    setNoteContent(newText);
    localStorage.setItem(storageKey, newText);
    
    setTimeout(() => {
      if (textAreaRef.current) {
        textAreaRef.current.focus();
        textAreaRef.current.setSelectionRange(start + before.length, end + before.length);
      }
    }, 0);
  };

  const renderMarkdown = (text: string) => {
    if (!text) return null;
    
    // Very basic markdown parser for styling
    const lines = text.split('\n');
    let inList = false;
    const result: React.ReactNode[] = [];

    lines.forEach((line, i) => {
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const content = line.trim().substring(2);
        if (!inList) {
          inList = true;
          result.push(<ul key={`ul-${i}`} className={styles.markdownList}>
            <li key={`li-${i}`}>{formatInline(content)}</li>
          </ul>);
        } else {
          // Append to previous list
          const lastUl = result[result.length - 1] as React.ReactElement<any>;
          const newChildren = React.Children.toArray(lastUl.props.children).concat(<li key={`li-${i}`}>{formatInline(content)}</li>);
          result[result.length - 1] = React.cloneElement(lastUl, { children: newChildren });
        }
      } else {
        inList = false;
        result.push(<p key={`p-${i}`} className={styles.markdownParagraph}>{formatInline(line) || <br/>}</p>);
      }
    });

    return result;
  };

  const formatInline = (text: string) => {
    // Handling bold **text**
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={i}>{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  if (!isMounted) return <div className={styles.notesContainer}></div>;

  const hasNotes = noteContent.trim().length > 0;

  return (
    <div className={styles.notesContainer}>
      <div className={styles.notesHeader}>
        <h3 className={styles.title}>
          {rangeKey ? 'Range Notes' : 'Monthly Notes'}
        </h3>
        <div className={styles.actions}>
           {hasNotes && (
             <button 
               className={styles.iconButton} 
               onClick={() => setIsEditing(!isEditing)}
               title={isEditing ? "Preview" : "Edit"}
             >
               {isEditing ? <Eye size={18} /> : <Edit3 size={18} />}
             </button>
           )}
           <div className={styles.pinIcon}><Pin size={18} /></div>
        </div>
      </div>

      {!hasNotes && !isEditing ? (
        <div onClick={() => setIsEditing(true)} className={styles.emptyStateWrapper}>
          <EmptyState />
        </div>
      ) : (
        <>
          {isEditing ? (
            <div className={styles.editorWrapper}>
              <div className={styles.toolbar}>
                <button onClick={() => insertText('**', '**')} title="Bold"><Bold size={14} /></button>
                <button onClick={() => insertText('*', '*')} title="Italic"><Italic size={14} /></button>
                <button onClick={() => insertText('- ')} title="Bullet List"><List size={14} /></button>
              </div>
              <textarea
                ref={textAreaRef}
                className={styles.textArea}
                value={noteContent}
                onChange={handleNoteChange}
                placeholder="Jot down your monthly memos, goals, or important events here... (Markdown supported)"
                autoFocus
              />
            </div>
          ) : (
            <div 
               className={styles.previewArea} 
               onClick={() => setIsEditing(true)}
            >
              {renderMarkdown(noteContent)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
