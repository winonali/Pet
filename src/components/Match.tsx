import BottomNav from './BottomNav';

export default function Match() {
  return (
    <div className="pb-24 min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <header className="px-6 pt-8 pb-4 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-40">
        <h1 className="text-2xl font-bold tracking-tight text-text-main dark:text-slate-100 text-center font-display">毛孩配對</h1>
      </header>
      
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm aspect-[3/4] bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-neutral-soft dark:border-slate-700 overflow-hidden relative">
          <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-Pd2C90fR_dyZhyYzfFiXRpnJw12THQGTCOo-2TqLjA4hw1DZVc1q0L7gQd67qaMczvAGIiGn0fqGcRanCyTig_GbcZ6FWi3N2TecHthihz_uOHAXNohhCS512al4lTThzDXJkTRd-YilHVUPc-tQavOWj6MJiCGWmMwcQBzdd_n9S3ODtfvpuVO59-DJZxJBYIQKJcmEyNdNsNJubfeRjqCYu-oSWeuUgHmn4J_C7e-5YoCcK9p9URdTocScvqMj8xcRAikKaYA')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h2 className="text-3xl font-bold mb-1">波比, 3</h2>
            <p className="text-sm opacity-90 mb-4 flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span> 台北市</p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium">西高地白梗</span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium">活潑</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-6 mt-8">
          <button className="w-16 h-16 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          <button className="w-14 h-14 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center text-primary hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-2xl">star</span>
          </button>
          <button className="w-16 h-16 rounded-full bg-primary shadow-lg shadow-primary/30 flex items-center justify-center text-white hover:bg-primary/90 transition-colors">
            <span className="material-symbols-outlined text-3xl">favorite</span>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
