import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrips } from '../context/TripsContext';
import AddActivityModal from '../components/AddActivityModal';
import CalendarModal from '../components/CalendarModal';
import BottomNavigation from '../components/BottomNavigation';

const Timeline = () => {
  const navigate = useNavigate();
  const { activeTrip } = useTrips();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [viewMode, setViewMode] = useState('timeline');

  // If no active trip, redirect to empty dashboard
  if (!activeTrip) {
    navigate('/dashboard-empty');
    return null;
  }

  // Get trip display name (handle multi-destination)
  const tripName = activeTrip.destinations 
    ? activeTrip.destinations.map(d => d.name).join(' → ')
    : activeTrip.destination;

  // Extract first destination for "Day 1" display
  const firstDestination = activeTrip.destinations?.[0]?.name || activeTrip.destination?.split(',')[0] || 'Trip';

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen">
      {/* Top App Bar */}
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between">
          <div 
            onClick={() => navigate('/dashboard')}
            className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-header">
            Day 1: {firstDestination}
          </h2>
          <div className="flex w-12 items-center justify-end">
            <button 
              onClick={() => setShowCalendar(true)}
              className="flex items-center justify-center rounded-full h-12 w-12 bg-transparent text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className="material-symbols-outlined">calendar_today</span>
            </button>
          </div>
        </div>

        {/* Segmented Control */}
        <div className="flex px-4 py-2">
          <div className="flex h-11 flex-1 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 p-1">
            <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-slate-500 text-sm font-semibold leading-normal">
              <span className="truncate">Timeline</span>
              <input 
                checked={viewMode === 'timeline'}
                onChange={() => setViewMode('timeline')}
                className="invisible w-0" 
                name="view-toggle" 
                type="radio" 
                value="timeline"
              />
            </label>
            <label 
              className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-700 has-[:checked]:shadow-sm has-[:checked]:text-primary text-slate-500 text-sm font-semibold leading-normal"
              onClick={() => navigate('/map')}
            >
              <span className="truncate">Map</span>
              <input 
                checked={viewMode === 'map'}
                onChange={() => {}}
                readOnly
                className="invisible w-0" 
                name="view-toggle" 
                type="radio" 
                value="map"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="relative px-4 pb-32 pt-4">
        {/* Flight Activity */}
        <div className="grid grid-cols-[40px_1fr] gap-x-4">
          <div className="flex flex-col items-center pt-2">
            <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-white dark:ring-slate-900 z-10">
              <span className="material-symbols-outlined text-[18px]">flight_takeoff</span>
            </div>
            <div className="w-[2px] bg-slate-200 dark:bg-slate-700 h-full"></div>
          </div>
          <div className="relative pb-8">
            <div 
              onClick={() => navigate('/activity-detail')}
              className="rounded-xl bg-white dark:bg-slate-900 border-l-4 border-primary p-4 shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-slate-400">09:00 AM</span>
                <div className="stamp-visited">VISITED</div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Flight to Tokyo (NRT)</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">location_on</span> Terminal 1
                  </p>
                  <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">confirmation_number</span>
                    View Ticket
                  </button>
                </div>
                <div 
                  className="w-24 h-24 rounded-lg bg-cover bg-center shrink-0" 
                  style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDZHvZd2WXk_OegCXq7VDo0H-N6kTZUxvU9uC8W8Rhfa_Kz1uxvPtnWMvLfPt7k96emZlcgu7AB2GKDF7FjlGDJ8sLFDj6ICLZH7XsgVRI_cLRjiUlwD1LHjJ4_iIv5skcFkYliuQ8hpvYnA01eI_4P1rAkHePvEJYM4cRKA8mEHDzk8fdQOpAuDS33Lg__bNXzonN30efukevaXPBl0AGkcjVc-uoCwspJYU2-qOUPvNfFmBg1C09NL7j8mA6RPQLwdEvFbUREcPE')"}}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Transit Gap 1 */}
        <div className="grid grid-cols-[40px_1fr] gap-x-4">
          <div className="flex flex-col items-center">
            <div className="w-[2px] border-l-2 border-dashed border-slate-300 dark:border-slate-600 h-16"></div>
          </div>
          <div className="flex items-center h-16">
            <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">directions_car</span>
              45 min transit to Minato City
            </p>
          </div>
        </div>

        {/* Attraction Activity */}
        <div className="grid grid-cols-[40px_1fr] gap-x-4">
          <div className="flex flex-col items-center">
            <div className="w-[2px] bg-slate-200 dark:bg-slate-700 h-2"></div>
            <div className="size-8 rounded-full bg-green-500 flex items-center justify-center text-white ring-4 ring-white dark:ring-slate-900 z-10">
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            </div>
            <div className="w-[2px] bg-slate-200 dark:bg-slate-700 h-full"></div>
          </div>
          <div className="relative pb-8">
            <div className="rounded-xl bg-white dark:bg-slate-900 border-l-4 border-green-500 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">UP NEXT • 02:30 PM</span>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Visit teamLab Planets</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">location_on</span> 6-1-16 Toyosu, Koto-ku
                  </p>
                </div>
                <div 
                  className="w-24 h-24 rounded-lg bg-cover bg-center shrink-0" 
                  style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAAxMl5AyikEt_9LQnHCOEcv42MmgPXQtVqFz3mLHRDexuBGS9zGC4ug8CIdpswRJCALbt5e4GFopj6Uq6JTOt_vIbbXcxPcSp3Knk4TVfxXBW9LdLTLA3Yx1T82zSNGC-Go2TbUJCDiHSmkfjqXfZxUOgOQNX7W1mWjMKqTAV6slnI0cvXiFR-utKoWa8xq4Ef0ghcoT9yLOQoVavxfji0qRmM7nY9jpYQEoso0HbgVLXUGLLY37ejRwc_Xt6xfhY6rQVgyurNfV8')"}}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Transit Gap 2 */}
        <div className="grid grid-cols-[40px_1fr] gap-x-4">
          <div className="flex flex-col items-center">
            <div className="w-[2px] border-l-2 border-dashed border-slate-300 dark:border-slate-600 h-16"></div>
          </div>
          <div className="flex items-center h-16">
            <p className="text-slate-400 text-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">train</span>
              25 min subway ride
            </p>
          </div>
        </div>

        {/* Dinner Activity */}
        <div className="grid grid-cols-[40px_1fr] gap-x-4">
          <div className="flex flex-col items-center">
            <div className="w-[2px] bg-slate-200 dark:bg-slate-700 h-2"></div>
            <div className="size-8 rounded-full bg-orange-500 flex items-center justify-center text-white ring-4 ring-white dark:ring-slate-900 z-10">
              <span className="material-symbols-outlined text-[18px]">restaurant</span>
            </div>
            <div className="w-[2px] bg-slate-200 dark:bg-slate-700 h-8"></div>
          </div>
          <div className="relative pb-8">
            <div className="rounded-xl bg-white dark:bg-slate-900 border-l-4 border-orange-500 p-4 shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">07:00 PM</span>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">Dinner at Ichiran Ramen</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">location_on</span> Shibuya City, Tokyo
                  </p>
                </div>
                <div 
                  className="w-24 h-24 rounded-lg bg-cover bg-center shrink-0" 
                  style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDxnaS4pltZMpAGwPvdKH77vXnqoWuC8HMcCRTV6CO2opAG0fwQYswZDoFee8T0uCipEdGwn2sQ-wAQFTmeXQAfimxgSe2SRPv4c_hyxcs6xjlPawSbf4Dc9BXazQS0h0hOCwre5t3rZpxNhxts3u4C1RU9cN82WjxHYmZ0a_q-UXA1rAzC9qj8_ZZzQ7z1goGM_1JkBvNGcbHIgaLAuSbBUCgIX-CRp1yma8jFDQbkokNnDX1gEvKhXw0qWLbI-4O7K5JddbUAoDw')"}}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-32 right-6 size-14 bg-primary text-white rounded-full shadow-lg shadow-primary/40 flex items-center justify-center z-40 hover:scale-110 hover:-translate-y-1 transition-all"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      {/* Bottom Navigation */}
      <BottomNavigation />

      {/* Add Activity Modal */}
      {showAddModal && <AddActivityModal onClose={() => setShowAddModal(false)} />}
      
      {/* Calendar Modal */}
      {showCalendar && <CalendarModal onClose={() => setShowCalendar(false)} currentDate="Oct 12 - Oct 26, 2024" />}
    </div>
  );
};

export default Timeline;
