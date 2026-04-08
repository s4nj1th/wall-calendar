import { useState, useCallback, useEffect } from "react";
import { isBefore } from "date-fns";

export interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({
    startDate: null,
    endDate: null,
  });
  
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback((date: Date) => {
    setRange({ startDate: date, endDate: null });
    setHoverDate(date);
    setIsDragging(true);
  }, []);

  const handleMouseEnter = useCallback((date: Date) => {
    if (isDragging) {
      setHoverDate(date);
    }
  }, [isDragging]);

  const handleMouseUp = useCallback((date: Date) => {
    if (isDragging) {
      setIsDragging(false);
      setRange((prev) => {
        if (!prev.startDate) return prev;
        if (prev.startDate.getTime() === date.getTime()) {
           return { startDate: prev.startDate, endDate: null };
        }
        return { startDate: prev.startDate, endDate: date };
      });
      setHoverDate(null);
    }
  }, [isDragging]);

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        setRange(prev => {
          if (prev.startDate && hoverDate && prev.startDate.getTime() !== hoverDate.getTime()) {
            return { startDate: prev.startDate, endDate: hoverDate };
          }
          return prev;
        });
        setHoverDate(null);
      }
    };
    
    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => window.removeEventListener("mouseup", handleGlobalMouseUp);
  }, [isDragging, hoverDate]);

  const resetHover = useCallback(() => {
    if (!isDragging) {
      setHoverDate(null);
    }
  }, [isDragging]);

  return {
    startDate: range.startDate,
    endDate: range.endDate,
    hoverDate,
    handleMouseDown,
    handleMouseEnter,
    handleMouseUp,
    resetHover,
  };
}
