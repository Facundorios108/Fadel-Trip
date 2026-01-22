import React from 'react';

export default function CalendarModal({ onClose, currentDate = 'Oct 12 - Oct 26, 2024' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-sm mx-4 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">calendar_month</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Trip Dates</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Tokyo, Japan</p>
            </div>
          </div>
        </div>

        {/* Current Date Range */}
        <div className="p-6">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">event</span>
                <span className="font-semibold text-slate-900 dark:text-white">Current Dates</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{currentDate}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">15 days</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 space-y-3">
            <button className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20 border border-primary/20 hover:border-primary/40 transition-all group">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-xl">edit_calendar</span>
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Change Dates</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Select new travel dates</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">arrow_forward</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-primary/40 transition-all group">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-xl">add_circle</span>
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">Add Days</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Extend your trip</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-400 group-hover:text-green-500 transition-colors">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="px-6 pb-6">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-xl mt-0.5">info</span>
              <div>
                <p className="text-xs font-medium text-amber-900 dark:text-amber-200">Date Management</p>
                <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">Changing dates will reorganize your timeline automatically</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
