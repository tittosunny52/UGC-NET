import QuizEngine from './components/QuizEngine';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="h-16 bg-[#1e3a8a] text-white flex items-center justify-between px-6 shadow-md z-50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <div className="w-6 h-6 border-4 border-[#1e3a8a] border-t-emerald-500 rounded-full animate-spin-slow"></div>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight uppercase tracking-wide">UGC NET June 2024</h1>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-medium">Tourism Administration and Management</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden md:block text-right">
            <p className="text-sm font-semibold">Candidate: Rahul Sharma</p>
            <p className="text-[10px] opacity-75 uppercase font-bold tracking-tighter">Roll No: 2405100892</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
            <span className="text-xs font-bold">RS</span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto">
        <QuizEngine />
      </main>

      {/* Footer Status Bar */}
      <footer className="h-10 bg-slate-100 border-t flex items-center justify-between px-6 text-[10px] text-slate-500 font-bold shrink-0 uppercase tracking-tight">
        <div className="flex gap-4">
          <span>NTA-Simulated Academic Portal v2.0</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Server Status: Stable</span>
        </div>
        <div className="hidden sm:flex gap-6">
          <a href="#" className="hover:text-indigo-600">Instruction Manual</a>
          <a href="#" className="hover:text-indigo-600">Accessibility</a>
          <a href="#" className="hover:text-indigo-600">Report Issue</a>
        </div>
      </footer>
    </div>
  );
}
