import { useNavigate } from 'react-router-dom';
import BottomNavigation from '../components/BottomNavigation';

const ActivityDetail = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen">
      {/* Header Navigation */}
      <div className="sticky top-0 z-50 flex items-center bg-white/80 dark:bg-background-dark/80 backdrop-blur-md p-4 justify-between border-b border-gray-100 dark:border-gray-800">
        <div 
          onClick={() => navigate('/timeline')}
          className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </div>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          VoyageOS
        </h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-transparent text-slate-900 dark:text-white">
            <span className="material-symbols-outlined">more_horiz</span>
          </button>
        </div>
      </div>

      <div className="relative min-h-screen topographic-bg">
        {/* Timeline Background (Dimmed) */}
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-[2px]"></div>
        
        <div className="relative z-10 p-4 space-y-4">
          {/* Previous Item (Dimmed) */}
          <div className="opacity-40 scale-95 origin-bottom transition-all">
            <div className="grid grid-cols-[40px_1fr] gap-x-2 px-2">
              <div className="flex flex-col items-center gap-1">
                <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-700"></div>
                <div className="size-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">hotel</span>
                </div>
                <div className="w-0.5 h-full bg-gray-300 dark:bg-gray-700"></div>
              </div>
              <div className="flex flex-1 flex-col py-3">
                <p className="text-sm font-medium">Check-out: Park Hyatt</p>
                <p className="text-xs opacity-70">8:00 AM</p>
              </div>
            </div>
          </div>

          {/* EXPANDED ACTIVITY CARD */}
          <div className="glass-card rounded-xl overflow-hidden shadow-2xl border-l-[6px] border-primary animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Card Hero Image */}
            <div 
              className="w-full h-40 bg-center bg-no-repeat bg-cover relative" 
              style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB_8tb8f9qE6SdQskaZq8pgfR51teqZIk7wV1NG-tNmrmhpsZzRSW-dCCbnptrkfv7C3uTJH1zZ8TOzYeRgPvKq3CS1PTm9r7RPct5rUULEVfvPwB6O3f5-j0eKF9gJAXB8XtkZbbqcW19VYeNpWABDW1N9YUX2nzd0AJvt_fUq2E5UrsnKhWkUhhx8puW7nrC0EPOXN9wxJJv6GHKshasQrob6f3eYZ52sK5VJ6V14Rt3PAuiUTl2UhWiWSCaxj6-YWfsHted4GdM')"}}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Transport
                </span>
                <h3 className="text-white text-xl font-bold">Flight to Tokyo</h3>
              </div>
            </div>

            <div className="p-5 space-y-6">
              {/* Header Info */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-primary text-sm font-bold tracking-wide uppercase">JL 408 • Japan Airlines</p>
                  <p className="text-2xl font-bold">10:30 AM — 4:45 PM</p>
                  <div className="flex items-center gap-1 text-green-500 dark:text-green-400">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    <span className="text-xs font-semibold">Confirmed</span>
                  </div>
                </div>
                <button className="bg-primary text-white flex items-center gap-2 px-4 py-2 rounded-full shadow-lg shadow-primary/30 transition-transform active:scale-95">
                  <span className="material-symbols-outlined text-lg">qr_code_2</span>
                  <span className="text-sm font-bold">Boarding Pass</span>
                </button>
              </div>

              {/* Quick Details Chips */}
              <div className="flex gap-3 flex-wrap">
                <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 px-4">
                  <span className="material-symbols-outlined text-primary text-xl">event_seat</span>
                  <p className="text-primary text-sm font-bold">Seat 12A</p>
                </div>
                <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 px-4">
                  <span className="material-symbols-outlined text-primary text-xl">gate</span>
                  <p className="text-primary text-sm font-bold">Gate 62</p>
                </div>
                <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-gray-100 dark:bg-gray-800 border border-transparent px-4">
                  <span className="material-symbols-outlined text-gray-500 text-xl">luggage</span>
                  <p className="text-gray-700 dark:text-gray-300 text-sm font-bold">Terminal 3</p>
                </div>
              </div>

              {/* Details List */}
              <div className="space-y-1 border-t border-gray-100 dark:border-gray-800 pt-4">
                <div className="flex justify-between items-center py-2">
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-tight">Booking Ref</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold font-mono">XYZ789-2024</p>
                    <span className="material-symbols-outlined text-primary cursor-pointer text-lg">content_copy</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2">
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-tight">Duration</p>
                  <p className="text-sm font-bold">11h 15m</p>
                </div>
              </div>

              {/* Notes Section */}
              <div className="bg-gray-50/50 dark:bg-gray-900/50 rounded-xl p-4 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-gray-400 text-lg">sticky_note_2</span>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Notes</p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  Don't forget to pack the digital nomad visa physical copy. Japan Airlines allows 2 checked bags (23kg each). Meeting Tanaka-san at the arrival gate.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button className="flex items-center justify-center gap-2 h-12 rounded-full bg-gray-100 dark:bg-gray-800 text-slate-900 dark:text-white font-bold text-sm border border-gray-200 dark:border-gray-700 active:bg-gray-200 transition-colors">
                  <span className="material-symbols-outlined text-xl">map</span>
                  Directions
                </button>
                <button className="flex items-center justify-center gap-2 h-12 rounded-full bg-gray-100 dark:bg-gray-800 text-slate-900 dark:text-white font-bold text-sm border border-gray-200 dark:border-gray-700 active:bg-gray-200 transition-colors">
                  <span className="material-symbols-outlined text-xl">support_agent</span>
                  Contact
                </button>
              </div>
            </div>
          </div>

          {/* Next Item (Dimmed) */}
          <div className="opacity-40 scale-95 origin-top transition-all">
            <div className="grid grid-cols-[40px_1fr] gap-x-2 px-2">
              <div className="flex flex-col items-center gap-1">
                <div className="w-0.5 h-full bg-gray-300 dark:bg-gray-700"></div>
                <div className="size-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">directions_car</span>
                </div>
                <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-700"></div>
              </div>
              <div className="flex flex-1 flex-col py-3">
                <p className="text-sm font-medium">Uber to Hotel</p>
                <p className="text-xs opacity-70">5:30 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default ActivityDetail;
