import { X, Upload, Trash2 } from "lucide-react";
import { useRef } from "react";

interface SettingsModalProps {
  onClose: () => void;
  useIndianDefaults: boolean;
  toggleIndianHolidays: (value: boolean) => void;
  uploadCustomICS: (text: string) => void;
  clearCustomICS: () => void;
}

export function SettingsModal({
  onClose,
  useIndianDefaults,
  toggleIndianHolidays,
  uploadCustomICS,
  clearCustomICS
}: SettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) {
        uploadCustomICS(text);
      }
    };
    reader.readAsText(file);
    
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-background rounded-xl shadow-xl border overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b bg-muted/30">
          <h2 className="text-lg font-bold">Calendar Settings</h2>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-full cursor-pointer">
             <X size={20} />
          </button>
        </div>
        
        <div className="p-6 flex flex-col gap-6">
           <div className="flex items-center justify-between">
              <div>
                 <h3 className="font-medium text-foreground">Indian Holidays</h3>
                 <p className="text-sm text-muted-foreground mr-4">Include major standard Indian holidays by default.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input 
                  type="checkbox" 
                  value="" 
                  className="sr-only peer" 
                  checked={useIndianDefaults}
                  onChange={(e) => toggleIndianHolidays(e.target.checked)}
                />
                <div className="w-11 h-6 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
           </div>
           
           <div className="border-t pt-6">
              <h3 className="font-medium text-foreground mb-1">Custom .ics Holidays</h3>
              <p className="text-sm text-muted-foreground mb-4">Upload your own .ics file (e.g., from Google Calendar) to display standard events as holidays.</p>
              
              <div className="flex gap-2">
                 <button 
                   onClick={() => fileInputRef.current?.click()}
                   className="flex-1 flex justify-center items-center gap-2 bg-primary text-white py-2 px-4 rounded-md hover:bg-primary/90 transition-colors text-sm font-medium cursor-pointer"
                 >
                   <Upload size={16} /> Upload .ics File
                 </button>
                 <button 
                   onClick={clearCustomICS}
                   className="flex justify-center items-center p-2 rounded-md border border-destructive text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                   title="Clear Custom Holidays"
                 >
                   <Trash2 size={16} />
                 </button>
                 <input 
                   type="file" 
                   accept=".ics" 
                   className="hidden" 
                   ref={fileInputRef}
                   onChange={handleFileUpload}
                 />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
