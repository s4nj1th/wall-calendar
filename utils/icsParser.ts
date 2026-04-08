export interface HolidayEvent {
  date: Date;
  name: string;
}

export function parseICS(icsData: string): HolidayEvent[] {
  const events: HolidayEvent[] = [];
  const lines = icsData.split(/\r?\n/);
  
  let inEvent = false;
  let currentEvent: Partial<HolidayEvent> = {};
  
  // A simple parsing loop handling standard VEVENT blocks
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("BEGIN:VEVENT")) {
      inEvent = true;
      currentEvent = {};
    } else if (line.startsWith("END:VEVENT")) {
      inEvent = false;
      if (currentEvent.date && currentEvent.name) {
        events.push({
           date: currentEvent.date,
           name: currentEvent.name
        });
      }
    } else if (inEvent) {
      if (line.startsWith("DTSTART;VALUE=DATE:") || line.startsWith("DTSTART:")) {
        const dateStr = line.split(":")[1];
        // ics dates often arrive as YYYYMMDD
        if (dateStr && dateStr.length >= 8) {
           const year = parseInt(dateStr.substring(0, 4), 10);
           const month = parseInt(dateStr.substring(4, 6), 10) - 1;
           const day = parseInt(dateStr.substring(6, 8), 10);
           currentEvent.date = new Date(year, month, day);
        }
      } else if (line.startsWith("SUMMARY:")) {
        currentEvent.name = line.substring(8).trim();
      }
    }
  }
  
  return events;
}
