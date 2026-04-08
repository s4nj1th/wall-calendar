import { useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { formatRangeKey } from "../utils/calendar";

interface NotesPanelProps {
  startDate: Date | null;
  endDate: Date | null;
}

export function NotesPanel({ startDate, endDate }: NotesPanelProps) {
  const [allNotes, setAllNotes] = useLocalStorage<Record<string, string>>("calendar-notes", {});
  const [localNote, setLocalNote] = useState("");

  const hasSelection = startDate !== null;
  
  const currentKey = hasSelection
    ? formatRangeKey(startDate, endDate || startDate)
    : null;

  useEffect(() => {
    if (currentKey) {
      setLocalNote(allNotes[currentKey] || "");
    } else {
      setLocalNote("");
    }
  }, [currentKey, allNotes]);

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLocalNote(value);
    
    if (currentKey) {
      setAllNotes((prev) => ({
        ...prev,
        [currentKey]: value,
      }));
    }
  };

  return (
    <div className="flex flex-col h-full pl-2 pr-1">
      <div className="mb-2">
        <h3 className="text-sm font-bold text-foreground tracking-tight">Notes</h3>
      </div>

      <div className="flex-1 relative group mt-1">
        <textarea
          value={localNote}
          onChange={handleNoteChange}
          disabled={!hasSelection}
          placeholder={hasSelection ? "" : "Select a date..."}
          className="w-full h-[300px] resize-none bg-transparent border-0 focus:ring-0 focus:outline-none text-foreground/80 leading-8 p-0 notebook-textarea text-xs placeholder:text-muted-foreground/50 transition-colors"
          style={{ backgroundImage: "linear-gradient(transparent, transparent 31px, #e2e8f0 32px)", backgroundSize: "100% 32px", lineHeight: "32px", backgroundAttachment: "local", paddingTop: "0px" }}
          aria-label="Notes for selected date range"
        />
      </div>
    </div>
  );
}
