import { format, addMonths, subMonths } from "date-fns";
import { useMemo } from "react";
import { CalendarDay, getCalendarDays } from "../utils/calendar";
import { DayCell } from "./DayCell";
import { clsx } from "clsx";

interface CalendarGridProps {
  currentMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  getHolidaysForDate: (date: Date) => string[];
  onMouseDown: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
  onMouseUp: (date: Date) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({
  currentMonth,
  startDate,
  endDate,
  hoverDate,
  getHolidaysForDate,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}: CalendarGridProps) {
  const days = useMemo(() => getCalendarDays(currentMonth), [currentMonth]);

  return (
    <div className="flex flex-col w-full px-6 py-6 shrink-0 bg-background">
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className={clsx(
              "text-center text-xs md:text-sm font-bold tracking-wider uppercase",
              day === "Sat" || day === "Sun" ? "text-primary" : "text-foreground"
            )}
          >
            {day}
          </div>
        ))}
      </div>

      <div className="relative flex-1 bg-background" style={{ minHeight: "320px" }}>
        <div className="grid grid-cols-7 gap-y-2 absolute inset-0">
            {days.map((day, i) => (
              <DayCell
                key={day.date ? `${day.date.toISOString()}-${i}` : `empty-${i}`}
                day={day}
                startDate={startDate}
                endDate={endDate}
                hoverDate={hoverDate}
                holidays={day.date ? getHolidaysForDate(day.date) : []}
                onMouseDown={onMouseDown}
                onMouseEnter={onMouseEnter}
                onMouseUp={onMouseUp}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
