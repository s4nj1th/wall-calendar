import { format } from "date-fns";
import { memo } from "react";
import { motion } from "framer-motion";
import { CalendarDay, isDateInSelectedRange } from "../utils/calendar";
import { clsx } from "clsx";

interface DayCellProps {
  day: CalendarDay;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  holidays: string[];
  onMouseDown: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseUp: (date: Date) => void;
}

export const DayCell = memo(function DayCell({
  day,
  startDate,
  endDate,
  hoverDate,
  holidays,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}: DayCellProps) {
  if (!day.date) {
    return <div className="w-full aspect-square" />;
  }

  const { date, isCurrentMonth, isToday, isWeekend } = day;


  const selectionInfo = isDateInSelectedRange(date, startDate, endDate);
  
  let isHoverBetween = false;
  let isHoverEnd = false;
  
  if (startDate && !endDate && hoverDate) {
    const hoverInfo = isDateInSelectedRange(date, startDate, hoverDate);
    isHoverBetween = hoverInfo.isBetween;
    isHoverEnd = hoverInfo.isEnd;
  }

  const isStart = selectionInfo.isStart;
  const isEnd = selectionInfo.isEnd;
  const isBetween = selectionInfo.isBetween;
  const isSelected = selectionInfo.isSelected;

  const isEdge = isStart || isEnd || isHoverEnd;
  const isHighlighted = isBetween || isHoverBetween;

  return (
    <button
      onMouseDown={() => onMouseDown(date)}
      onMouseEnter={() => onMouseEnter(date)}
      onMouseUp={() => onMouseUp(date)}
      className="relative w-full aspect-square flex flex-col items-center justify-center p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:z-10 group"
      aria-label={`${format(date, "MMMM d, yyyy")}${isSelected ? ' (Selected)' : ''}${isToday ? ' (Today)' : ''}`}
      aria-pressed={isSelected}
    >
      {(isHighlighted || isEdge) && (
        <div
          className={clsx(
            "absolute inset-0 z-0 transition-all duration-300 pointer-events-none",
            {
              "bg-primary/10": isHighlighted || isStart || isEnd,
              "bg-primary/20": isEdge && !isStart && !isEnd,
            }
          )}
        />
      )}

      {(isStart || isEnd || isHoverEnd) && (
        <div
          className={clsx(
            "absolute inset-1 rounded-full z-10 border-2 transition-all duration-300 pointer-events-none",
            (isStart || isEnd) ? "border-primary" : "border-primary/40 border-dashed opacity-50 scale-95"
          )}
        />
      )}
      
      {isToday && !isSelected && (
        <div className="absolute inset-x-3 bottom-0 h-[2px] bg-primary/40 rounded-full z-0" />
      )}

      {holidays && holidays.length > 0 && !isStart && !isEnd && (
        <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full z-10 shadow-sm shadow-rose-900/20" />
      )}
      
      {holidays && holidays.length > 0 && (
         <div className="absolute bottom-[2px] inset-x-0 flex flex-col items-center pointer-events-none z-10 opacity-90">
           {holidays.slice(0,1).map((h, i) => (
             <span key={i} className="text-[9px] leading-tight text-rose-500 dark:text-rose-400 font-bold truncate w-full text-center px-0.5">
               {h}
             </span>
           ))}
         </div>
      )}

      <span
        className={clsx(
          "relative z-20 text-sm md:text-base mx-auto flex items-center justify-center w-8 h-8 rounded-full transition-colors",
          {
            "text-primary font-bold": isStart || isEnd || (!isStart && !isEnd && isWeekend && isCurrentMonth),
            "text-foreground font-medium": !isStart && !isEnd && !isWeekend && isCurrentMonth,
            "text-muted-foreground font-normal": !isCurrentMonth,
            "opacity-30": !isCurrentMonth && !isSelected,
            "group-hover:bg-black/5": !isStart && !isEnd && !isHoverEnd && !isHoverBetween && !isBetween,
          }
        )}
      >
        {date.getDate()}
      </span>
    </button>
  );
});
