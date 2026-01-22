import { useState } from 'react';

const AddActivityModal = ({ onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('food');
  const [activityName, setActivityName] = useState('');
  const [activityTime, setActivityTime] = useState('18:30');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (showSuccess) {
    return (
      <>
        {/* Success Notification */}
        <div className="fixed top-20 left-4 right-4 z-[100] flex justify-center animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="bg-slate-900/90 dark:bg-white/90 backdrop-blur-md text-white dark:text-slate-900 px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10">
            <span className="material-symbols-outlined text-green-400">check_circle</span>
            <span className="text-sm font-bold">Adventure added to Day 1: Tokyo!</span>
          </div>
        </div>

        {/* Success Modal */}
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[4px] z-[60] flex items-end">
          <div className="w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl overflow-hidden relative">
            <div className="absolute inset-x-0 top-0 h-64 flex items-center justify-center pointer-events-none z-10">
              <div className="success-checkmark bg-green-500 size-24 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 ring-8 ring-green-100 dark:ring-green-900/30">
                <span className="material-symbols-outlined text-white text-6xl font-bold">check</span>
              </div>
            </div>

            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            </div>

            <div className="px-6 py-4 flex items-center justify-between opacity-30">
              <h2 className="font-header text-2xl font-bold text-slate-900 dark:text-white">New Adventure</h2>
              <button className="size-9 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="px-6 pb-12 space-y-8">
              <div className="space-y-6 opacity-30">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Plan</label>
                  <div className="w-full bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-4 text-lg font-medium text-slate-900 dark:text-white">
                    {activityName || 'Late Night Ramen Hunt'}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Time</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">schedule</span>
                    <div className="w-full bg-slate-50 dark:bg-slate-800/60 rounded-2xl pl-12 pr-4 py-4 font-bold text-slate-900 dark:text-white">
                      {activityTime}
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full h-16 bg-green-500 rounded-2xl shadow-xl shadow-green-500/20 text-white font-header text-lg font-bold flex items-center justify-center gap-3">
                <span className="material-symbols-outlined font-bold">task_alt</span>
                Adventure Added
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60] flex items-end">
      <div className="w-full bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
        </div>

        <div className="px-6 py-4 flex items-center justify-between">
          <h2 className="font-header text-2xl font-bold text-slate-900 dark:text-white">New Adventure</h2>
          <button 
            onClick={onClose}
            className="size-9 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="px-6 pb-12 space-y-8">
          {/* Category Pills */}
          <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
            <button 
              onClick={() => setSelectedCategory('food')}
              className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
                selectedCategory === 'food'
                  ? 'bg-orange-500 text-white border border-orange-500'
                  : 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-900/40'
              }`}
            >
              <span className="material-symbols-outlined text-lg">restaurant</span>
              <span className="text-sm font-bold">Food</span>
            </button>

            <button 
              onClick={() => setSelectedCategory('transport')}
              className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
                selectedCategory === 'transport'
                  ? 'bg-blue-500 text-white border border-blue-500'
                  : 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40'
              }`}
            >
              <span className="material-symbols-outlined text-lg">directions_car</span>
              <span className="text-sm font-bold">Transport</span>
            </button>

            <button 
              onClick={() => setSelectedCategory('activity')}
              className={`flex items-center gap-2 px-5 py-3 rounded-full whitespace-nowrap transition-all ${
                selectedCategory === 'activity'
                  ? 'bg-green-500 text-white border border-green-500'
                  : 'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 border border-green-100 dark:border-green-900/40'
              }`}
            >
              <span className="material-symbols-outlined text-lg">local_activity</span>
              <span className="text-sm font-bold">Activity</span>
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Plan</label>
              <textarea 
                value={activityName}
                onChange={(e) => setActivityName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/60 border-none rounded-2xl p-4 text-lg font-medium placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 text-slate-900 dark:text-white transition-all resize-none" 
                placeholder="What are you planning?" 
                rows="2"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Time</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">schedule</span>
                <input 
                  value={activityTime}
                  onChange={(e) => setActivityTime(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/60 border-none rounded-2xl pl-12 pr-4 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-primary/20 appearance-none" 
                  type="time"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button 
            onClick={handleSubmit}
            disabled={!activityName.trim()}
            className="w-full h-16 bg-gradient-to-r from-sky-400 to-blue-600 rounded-2xl shadow-xl shadow-blue-500/30 text-white font-header text-lg font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined">add_circle</span>
            Add to Timeline
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddActivityModal;
