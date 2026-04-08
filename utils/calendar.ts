import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  isToday,
} from "date-fns";

export interface CalendarDay {
  date: Date | null;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
}

export function getCalendarDays(currentMonth: Date): CalendarDay[] {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  const startDayOfWeek = monthStart.getDay(); // 0 (Sun) to 6 (Sat)
  
  // We want exactly 5 weeks (35 days constraints)
  const grid: CalendarDay[] = Array(35).fill({
    date: null,
    isCurrentMonth: false,
    isToday: false,
    isWeekend: false
  });

  daysInMonth.forEach((date, i) => {
    let slotIndex = startDayOfWeek + i;
    // Wrap around to top row if exceeding 35 slots
    if (slotIndex >= 35) {
      slotIndex = slotIndex % 35;
    }
    grid[slotIndex] = {
      date,
      isCurrentMonth: true,
      isToday: isToday(date),
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
    };
  });

  return grid;
}

export function formatRangeKey(start: Date, end: Date): string {
  // Use format for storage keys: YYYY-MM-DD_YYYY-MM-DD
  const startStr = format(start, "yyyy-MM-dd");
  const endStr = format(end, "yyyy-MM-dd");
  return `${startStr}_${endStr}`;
}

export function isDateInSelectedRange(
  date: Date,
  startDate: Date | null,
  endDate: Date | null
) {
  if (!startDate) {
    return {
      isStart: false,
      isEnd: false,
      isBetween: false,
      isSelected: false,
    };
  }
  
  if (endDate) {
    const isStart = isSameDay(date, startDate);
    const isEnd = isSameDay(date, endDate);
    const startTime = startDate.getTime();
    const endTime = endDate.getTime();
    const dateTime = date.getTime();
    
    const isBetween =
      (dateTime > startTime && dateTime < endTime) ||
      (dateTime > endTime && dateTime < startTime);

    // If reverse selected
    const actualStart = startTime <= endTime ? startDate : endDate;
    const actualEnd = startTime <= endTime ? endDate : startDate;

    return {
      isStart: isSameDay(date, actualStart),
      isEnd: isSameDay(date, actualEnd),
      isBetween,
      isSelected: isStart || isEnd || isBetween,
    };
  } else {
    return {
      isStart: isSameDay(date, startDate),
      isEnd: false,
      isBetween: false,
      isSelected: isSameDay(date, startDate),
    };
  }
}
