import { CalendarWall } from "../components/CalendarWall";

export default function Home() {
  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4 md:p-8">
      <main className="w-full max-w-7xl mx-auto flex flex-col items-center">
        
        <CalendarWall />
        
        <footer className="mt-16 w-full max-w-4xl border-t border-foreground/10 pt-8 pb-12 flex flex-col items-center text-center px-4">
          <div className="flex gap-6 text-sm font-medium text-muted-foreground mb-4">
            <a href="https://github.com/s4nj1th/wall-calendar" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-2">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              GitHub Source
            </a>
          </div>
          <p className="text-xs text-muted-foreground/60">
            Built using Next.js (App Router), Tailwind CSS, Framer Motion, and stored securely in Local Storage.
            <br/>&copy; {new Date().getFullYear()} Wall Calendar Component.
          </p>
        </footer>
      </main>
    </div>
  );
}
