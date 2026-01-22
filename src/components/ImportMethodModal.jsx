import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrips } from '../context/TripsContext';

export default function ImportMethodModal({ onClose, tripData }) {
  const navigate = useNavigate();
  const { createTrip } = useTrips();
  const [uploadingFile, setUploadingFile] = useState(false);

  const handleUploadDocuments = () => {
    // Create the trip first
    const trip = createTrip(tripData);
    
    // Create a hidden file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.xlsx,.xls,.doc,.docx,.txt';
    input.multiple = true;
    
    input.onchange = (e) => {
      const files = Array.from(e.target.files);
      if (files.length > 0) {
        setUploadingFile(true);
        // Store files info in localStorage for processing screen
        const filesInfo = files.map(f => ({
          name: f.name,
          size: f.size,
          type: f.type
        }));
        localStorage.setItem('uploadedFiles', JSON.stringify(filesInfo));
        localStorage.setItem('currentUploadTripId', trip.id);
        
        // Navigate to processing screen
        setTimeout(() => {
          onClose();
          navigate('/processing');
        }, 300);
      }
    };
    
    input.click();
  };

  const handleCreateManually = () => {
    // Create the trip and go to timeline
    createTrip(tripData);
    onClose();
    navigate('/timeline');
  };

  const handleUseTemplate = () => {
    alert('Templates coming soon! This feature will include pre-built itineraries for popular destinations.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl">edit_note</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">How to Plan?</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Choose your planning method</p>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Trip Info */}
          {tripData && (
            <div className="mx-6 mt-6 p-4 rounded-xl bg-gradient-to-br from-primary/5 to-blue-500/5 border border-primary/20">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-2xl">flight_takeoff</span>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{tripData.destination}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tripData.startDate} {tripData.endDate && `- ${tripData.endDate}`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Method Options */}
          <div className="p-6 space-y-3">
            {/* Upload Documents */}
            <button
              onClick={handleUploadDocuments}
              disabled={uploadingFile}
              className="w-full group"
            >
              <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-sky-50 dark:from-blue-950/20 dark:to-sky-950/20 border-2 border-blue-100 dark:border-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700/50 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="size-14 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-3xl">
                      {uploadingFile ? 'hourglass_empty' : 'cloud_upload'}
                    </span>
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Upload Documents</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      Import PDFs, Excel sheets, emails, or notes. Our AI will organize everything for you.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 text-xs bg-white/60 dark:bg-slate-800/60 rounded-full text-slate-700 dark:text-slate-300">📄 PDF</span>
                      <span className="px-2 py-1 text-xs bg-white/60 dark:bg-slate-800/60 rounded-full text-slate-700 dark:text-slate-300">📊 Excel</span>
                      <span className="px-2 py-1 text-xs bg-white/60 dark:bg-slate-800/60 rounded-full text-slate-700 dark:text-slate-300">📝 Notes</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-blue-500 transition-colors">arrow_forward</span>
                </div>
              </div>
            </button>

            {/* Create Manually */}
            <button
              onClick={handleCreateManually}
              className="w-full group"
            >
              <div className="p-5 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-2 border-green-100 dark:border-green-900/30 hover:border-green-300 dark:hover:border-green-700/50 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="size-14 rounded-xl bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-3xl">edit</span>
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">Create Manually</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      Build your itinerary step by step. Perfect for custom trips and spontaneous plans.
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-sm">check</span>
                      <span className="text-xs text-slate-600 dark:text-slate-400">Full control over every detail</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 group-hover:text-green-500 transition-colors">arrow_forward</span>
                </div>
              </div>
            </button>

            {/* Templates (Coming Soon) */}
            <button
              onClick={handleUseTemplate}
              className="w-full group opacity-60"
            >
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/20 dark:to-violet-950/20 border-2 border-purple-100 dark:border-purple-900/30">
                <div className="flex items-start gap-4">
                  <div className="size-14 rounded-xl bg-purple-500/10 dark:bg-purple-500/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-3xl">auto_awesome</span>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-slate-900 dark:text-white text-lg">Use Template</h3>
                      <span className="px-2 py-0.5 text-[10px] bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-full font-bold">SOON</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Pre-built itineraries for popular destinations. Coming soon!
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Footer Info */}
          <div className="px-6 pb-6">
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-xl mt-0.5">tips_and_updates</span>
                <div>
                  <p className="text-xs font-medium text-amber-900 dark:text-amber-200">Pro Tip</p>
                  <p className="text-xs text-amber-700 dark:text-amber-300 mt-1">
                    You can always mix methods! Upload documents now and add manual activities later.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
