"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { HeroImage } from "./HeroImage";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";
import { useDateRange } from "../hooks/useDateRange";
import { useHolidays } from "../hooks/useHolidays";
import { SettingsModal } from "./SettingsModal";
import { ListTodo, ListCollapse, Sun, Moon, Settings } from "lucide-react";

export function CalendarWall() {
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [showNotes, setShowNotes] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [direction, setDirection] = useState(1);
  const [isDark, setIsDark] = useState(false);

  const {
    holidays,
    useIndianDefaults,
    toggleIndianHolidays,
    uploadCustomICS,
    clearCustomICS,
    getHolidaysForDate
  } = useHolidays();

  const {
    startDate,
    endDate,
    hoverDate,
    handleMouseDown,
    handleMouseEnter,
    handleMouseUp,
    resetHover
  } = useDateRange();

  const handleMonthChange = (newMonth: Date) => {
    setDirection(newMonth > currentMonth ? 1 : -1);
    setCurrentMonth(newMonth);
  };

  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const renderSpiral = () => (
    <div className="flex justify-evenly absolute -top-3 left-0 right-0 z-50 px-4 pointer-events-none">
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} className="relative w-1 h-8 bg-[#888] rounded-full shadow-sm shadow-black/50 overflow-hidden">
             <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-white/20"></div>
        </div>
      ))}
    </div>
  );

  const pageVariants = {
    enter: (direction: number) => ({
      rotateX: direction > 0 ? 0 : 140, 
      opacity: direction > 0 ? 0 : 0.8, 
      zIndex: direction > 0 ? 1 : 20,
      y: direction > 0 ? 0 : -30,
      scale: direction > 0 ? 0.95 : 1,
      transformOrigin: "top",
    }),
    center: {
      rotateX: 0,
      opacity: 1,
      zIndex: 10,
      y: 0,
      scale: 1,
      transformOrigin: "top",
    },
    exit: (direction: number) => ({
      rotateX: direction > 0 ? 140 : 0,
      opacity: direction > 0 ? 0.8 : 0,
      zIndex: direction > 0 ? 20 : 1,
      y: direction > 0 ? -30 : 0,
      scale: direction > 0 ? 1 : 0.95,
      transformOrigin: "top",
    })
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-4 md:mt-8 flex flex-col items-center px-4 sm:px-6 mb-12" onMouseLeave={resetHover}>
      
      {showSettings && (
        <SettingsModal 
           onClose={() => setShowSettings(false)}
           useIndianDefaults={useIndianDefaults}
           toggleIndianHolidays={toggleIndianHolidays}
           uploadCustomICS={uploadCustomICS}
           clearCustomICS={clearCustomICS}
        />
      )}

      <div className="w-full max-w-[850px] flex flex-col sm:flex-row shadow-sm border border-foreground/10 bg-background/50 backdrop-blur-md p-4 rounded-3xl items-center justify-between gap-4 mb-8 z-20">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground sm:ml-4">Interactive Calendar</h2>
        
        <div className="flex flex-wrap gap-3 items-center justify-center">
          <button 
            onClick={() => setShowNotes(!showNotes)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-medium text-sm cursor-pointer shadow-sm"
            title="Toggle Notes Panel"
          >
            {showNotes ? <ListCollapse size={18} /> : <ListTodo size={18} />}
            <span className="hidden sm:inline">{showNotes ? "Hide Notes" : "View Notes"}</span>
          </button>
          
          <button 
            onClick={toggleTheme}
            className="flex items-center justify-center p-2.5 rounded-full bg-muted border border-foreground/5 hover:bg-muted-foreground/20 text-foreground transition-all cursor-pointer shadow-sm"
            title="Toggle Dark Mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button 
            onClick={() => setShowSettings(true)}
            className="flex items-center justify-center p-2.5 rounded-full bg-muted border border-foreground/5 hover:bg-muted-foreground/20 text-foreground transition-all cursor-pointer shadow-sm"
            title="Calendar Settings"
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      <div className="w-full max-w-[850px] flex flex-col md:flex-row justify-center items-start gap-8">
        
        <div 
           className={`transition-all duration-500 overflow-hidden shrink-0 z-10 order-2 md:order-1 ${
             showNotes ? "w-full md:w-[300px] opacity-100 max-h-[800px] mt-2 md:mt-0" : "w-0 opacity-0 max-h-0 md:max-h-full"
           }`}
        >
          <div className="bg-background/80 backdrop-blur-md rounded-2xl p-6 shadow-md border border-foreground/10 h-full min-h-[450px]">
             <NotesPanel startDate={startDate} endDate={endDate} />
          </div>
        </div>

        <div 
          className="relative w-full max-w-[500px] shrink-0 order-1 md:order-2 mx-auto md:mx-0"
          style={{ perspective: "1500px" }}
        >
          <div className="absolute inset-0 bg-white/5 dark:bg-black/5 shadow-xl rounded-b-md pointer-events-none" />
          
          {renderSpiral()}
          
          <div className="relative w-full h-[620px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentMonth.toISOString()}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                className="absolute inset-0 flex flex-col calendar-paper bg-background text-foreground rounded-b-md shadow-2xl"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="w-full relative h-[300px]">
                  <HeroImage currentMonth={currentMonth} onMonthChange={handleMonthChange} />
                </div>
                
                <div className="w-full flex transition-all duration-300">
                  <CalendarGrid
                    currentMonth={currentMonth}
                    startDate={startDate}
                    endDate={endDate}
                    hoverDate={hoverDate}
                    getHolidaysForDate={getHolidaysForDate}
                    onMouseDown={handleMouseDown}
                    onMouseEnter={handleMouseEnter}
                    onMouseUp={handleMouseUp}
                  />
                </div>

                <motion.div 
                  className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/20"
                  initial={{ opacity: direction > 0 ? 0 : 0.8 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: direction > 0 ? 0.8 : 0 }}
                  transition={{ duration: 0.8 }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
