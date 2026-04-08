import { memo, useState, useRef, useEffect } from "react";
import { format, addMonths, subMonths } from "date-fns";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

interface HeroImageProps {
  currentMonth: Date;
  onMonthChange?: (date: Date) => void;
}

export const HeroImage = memo(function HeroImage({ currentMonth, onMonthChange }: HeroImageProps) {
  const monthName = format(currentMonth, "MMMM").toUpperCase();
  const yearName = format(currentMonth, "yyyy");
  

  const monthNum = currentMonth.getMonth() + 1;
  const imageUrl = `https://picsum.photos/seed/calendar-${currentMonth.getFullYear()}-${monthNum}/1200/800`;

  return (
    <div className="relative w-full h-full overflow-hidden bg-muted rounded-t-md">
      <div className="absolute inset-0">
        <ImageWithLoader src={imageUrl} alt={`${monthName} calendar hero`} />
      </div>

      <div 
        className="absolute bottom-0 right-0 w-[70%] h-[40%] bg-primary z-10"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />
      <div 
        className="absolute bottom-0 left-0 w-[30%] h-[20%] bg-primary"
        style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
      />
      <div 
        className="absolute bottom-0 left-[20%] w-[35%] h-[25%] bg-background"
        style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
      />

      <div className="absolute bottom-4 right-6 flex items-end justify-between flex-col z-10 text-white drop-shadow-md">
        <div className="flex gap-2 mb-1 justify-end opacity-90">
          <button 
             onClick={() => onMonthChange && onMonthChange(subMonths(currentMonth, 1))}
             className="text-white hover:bg-white/20 p-1 rounded-full backdrop-blur-sm cursor-pointer"
          >
             <ChevronLeft size={20} />
          </button>
          <button 
             onClick={() => onMonthChange && onMonthChange(addMonths(currentMonth, 1))}
             className="text-white hover:bg-white/20 p-1 rounded-full backdrop-blur-sm cursor-pointer"
          >
             <ChevronRight size={20} />
          </button>
        </div>
        <div className="text-right leading-tight">
           <div className="text-2xl font-light tracking-wider">{yearName}</div>
           <div className="text-3xl font-bold tracking-widest">{monthName}</div>
        </div>
      </div>
    </div>
  );
});

function ImageWithLoader({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className="w-full h-full relative bg-muted">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin opacity-50" />
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
