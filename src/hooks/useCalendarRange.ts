import { useState, useEffect, useCallback } from 'react';
import { addDays, subDays, startOfWeek, endOfWeek, isBefore, isAfter, isSameDay } from 'date-fns';

export interface CalendarRange {
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
}

export function useCalendarRange(initialDate: Date = new Date()) {
  const [range, setRange] = useState<CalendarRange>({
    startDate: null,
    endDate: null,
    hoverDate: null,
  });
  
  const [isMounted, setIsMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('calendar_range_selection');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRange({
          startDate: parsed.startDate ? new Date(parsed.startDate) : null,
          endDate: parsed.endDate ? new Date(parsed.endDate) : null,
          hoverDate: null,
        });
      } catch (e) {
        console.error('Failed to parse saved calendar range');
      }
    }
  }, []);

  // Save to localStorage when range changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('calendar_range_selection', JSON.stringify({
        startDate: range.startDate,
        endDate: range.endDate,
      }));
    }
  }, [range.startDate, range.endDate, isMounted]);

  const selectDate = useCallback((date: Date) => {
    setRange(prev => {
      const { startDate, endDate } = prev;

      // Reset if both are selected
      if (startDate && endDate) {
        return { ...prev, startDate: date, endDate: null };
      }

      // If no start date, set start date
      if (!startDate) {
        return { ...prev, startDate: date, endDate: null };
      }

      // If start date exists, set end date intelligently
      if (isBefore(date, startDate)) {
        return { ...prev, startDate: date, endDate: startDate };
      } else {
        return { ...prev, endDate: date };
      }
    });
  }, []);

  const setHoverDate = useCallback((date: Date | null) => {
    setRange(prev => ({ ...prev, hoverDate: date }));
  }, []);

  const clearSelection = useCallback(() => {
    setRange({ startDate: null, endDate: null, hoverDate: null });
  }, []);

  // Quick Selects
  const selectThisWeek = useCallback(() => {
    const today = new Date();
    setRange({
      startDate: startOfWeek(today),
      endDate: endOfWeek(today),
      hoverDate: null,
    });
  }, []);

  const selectNext7Days = useCallback(() => {
    const today = new Date();
    setRange({
      startDate: today,
      endDate: addDays(today, 6),
      hoverDate: null,
    });
  }, []);

  const selectNext30Days = useCallback(() => {
    const today = new Date();
    setRange({
      startDate: today,
      endDate: addDays(today, 29),
      hoverDate: null,
    });
  }, []);

  return {
    ...range,
    selectDate,
    setHoverDate,
    clearSelection,
    selectThisWeek,
    selectNext7Days,
    selectNext30Days,
    isMounted,
  };
}
