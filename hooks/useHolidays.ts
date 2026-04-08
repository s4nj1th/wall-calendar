import { useState, useEffect } from "react";
import { HolidayEvent, parseICS } from "../utils/icsParser";
import { isSameDay } from "date-fns";

const INDIAN_HOLIDAYS_DEFAULT_ICS = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260126
SUMMARY:Republic Day
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260303
SUMMARY:Holi
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260410
SUMMARY:Good Friday
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260414
SUMMARY:Ambedkar Jayanti
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260501
SUMMARY:Labour Day
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20260815
SUMMARY:Independence Day
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20261002
SUMMARY:Gandhi Jayanti
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20261020
SUMMARY:Dussehra
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20261108
SUMMARY:Diwali
END:VEVENT
BEGIN:VEVENT
DTSTART;VALUE=DATE:20261225
SUMMARY:Christmas Day
END:VEVENT
END:VCALENDAR
`;

export function useHolidays() {
  const [holidays, setHolidays] = useState<HolidayEvent[]>([]);
  const [useIndianDefaults, setUseIndianDefaults] = useState(true);

  useEffect(() => {
    const storedToggle = localStorage.getItem("wall-calendar-indian-holidays");
    if (storedToggle !== null) {
      setUseIndianDefaults(storedToggle === "true");
    }

    const customIcsText = localStorage.getItem("wall-calendar-custom-ics");
    
    let activeHolidays: HolidayEvent[] = [];
    
    if (useIndianDefaults || storedToggle === null) {
       activeHolidays = [...activeHolidays, ...parseICS(INDIAN_HOLIDAYS_DEFAULT_ICS.trim())];
    }
    
    if (customIcsText) {
       activeHolidays = [...activeHolidays, ...parseICS(customIcsText)];
    }
    
    setHolidays(activeHolidays);
  }, [useIndianDefaults]);

  const toggleIndianHolidays = (active: boolean) => {
    setUseIndianDefaults(active);
    localStorage.setItem("wall-calendar-indian-holidays", active.toString());
  };

  const uploadCustomICS = (icsText: string) => {
    localStorage.setItem("wall-calendar-custom-ics", icsText);
    setUseIndianDefaults(prev => prev);
  };

  const clearCustomICS = () => {
    localStorage.removeItem("wall-calendar-custom-ics");
    setUseIndianDefaults(prev => prev);
  };

  const getHolidaysForDate = (date: Date) => {
    return holidays.filter(h => isSameDay(h.date, date)).map(h => h.name);
  };

  return {
    holidays,
    useIndianDefaults,
    toggleIndianHolidays,
    uploadCustomICS,
    clearCustomICS,
    getHolidaysForDate
  };
}
