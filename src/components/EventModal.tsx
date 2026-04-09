import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Holiday } from '../utils/holidays';
import styles from './EventModal.module.css';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: Date | null;
  events: Holiday[];
}

export default function EventModal({ isOpen, onClose, date, events }: EventModalProps) {
  if (!date) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay} onClick={onClose}>
          <motion.div
            className={`${styles.modalContainer} glass`}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className={styles.modalHeader}>
              <h2 className={styles.dateTitle}>
                {date.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </h2>
              <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
                &times;
              </button>
            </div>

            <div className={styles.modalBody}>
              {events.length > 0 ? (
                <div className={styles.eventsList}>
                  {events.map((event, index) => (
                    <div key={index} className={styles.eventCard}>
                      <div className={styles.eventCardHeader}>
                        <h3 className={styles.eventName}>{event.name}</h3>
                        <span className={`${styles.eventTypeBadge} ${event.type === 'indian' ? styles.badgeIndian : styles.badgeGlobal}`}>
                          {event.type.charAt(0).toUpperCase() + event.type.slice(1)} Event
                        </span>
                      </div>
                      <p className={styles.eventDescription}>
                        {event.description || "Detailed info about this public event will be updated soon."}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.noEvents}>
                  <p>No public events scheduled for this day.</p>
                </div>
              )}
            </div>
            
            <div className={styles.modalFooter}>
              <button className={styles.doneButton} onClick={onClose}>Done</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
