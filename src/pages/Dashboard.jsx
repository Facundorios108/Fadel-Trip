import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AddActivityModal from '../components/AddActivityModal';
import UploadFileModal from '../components/UploadFileModal';
import BottomNavigation from '../components/BottomNavigation';
import { FALLBACK_IMAGES } from '../services/unsplashService';

const Dashboard = () => {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  
  // Trip data (in a real app, this would come from state management or API)
  const currentTrip = {
    destination: 'Tokyo, Japan',
    dates: 'Oct 12 — Oct 26, 2024',
    image: FALLBACK_IMAGES.tokyo
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col topographic-bg overflow-x-hidden pb-32">
      {/* TopAppBar */}
      <div className="flex items-center bg-transparent p-6 justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-2xl">explore</span>
          </div>
          <h1 className="text-background-dark dark:text-white text-2xl font-header font-bold leading-tight tracking-tight">
            VoyageOS
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-6 pt-2">
        {/* Hero Card - Dynamic Trip Image */}
        <div 
          onClick={() => navigate('/timeline')}
          className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mb-8 cursor-pointer hover:scale-[1.02] transition-transform"
          style={{
            backgroundImage: `url(${currentTrip.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          <div className="absolute top-4 left-4">
            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-3 py-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-white text-[10px] font-bold uppercase tracking-wider">Active Trip</span>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 text-white">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-header font-bold leading-tight">{currentTrip.destination}</h2>
              <div className="flex items-center gap-2 text-white/80">
                <span className="material-symbols-outlined text-sm">calendar_month</span>
                <span className="text-sm font-medium">{currentTrip.dates}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Add to Itinerary Section */}
        <div className="mb-6">
          <h3 className="text-slate-900 dark:text-white text-lg font-header font-bold mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">add_circle</span>
            Add to Itinerary
          </h3>
          <div className="flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm p-6">
            <div className="flex items-center gap-4 w-full">
              <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0">
                <span className="material-symbols-outlined text-2xl">upload_file</span>
              </div>
              <div className="flex flex-col">
                <p className="text-slate-900 dark:text-white text-sm font-bold leading-tight">
                  Universal Importer
                </p>
                <p className="text-slate-700 dark:text-slate-400 text-[11px] leading-snug">
                  Upload a new file (PDF, Excel) or notes
                </p>
              </div>
            </div>
            <button 
              onClick={() => setShowUploadModal(true)}
              className="w-full cursor-pointer items-center justify-center rounded-full h-10 px-4 bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 mt-2"
            >
              Upload File
            </button>
          </div>
        </div>
      </div>

      {/* FAB */}
      <div className="fixed bottom-32 right-6 z-40">
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-sky-400 to-primary text-white shadow-xl shadow-primary/40 hover:scale-110 hover:-translate-y-1 transition-all"
        >
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />

      {/* Add Activity Modal */}
      {showAddModal && <AddActivityModal onClose={() => setShowAddModal(false)} />}
      
      {/* Upload File Modal */}
      {showUploadModal && <UploadFileModal onClose={() => setShowUploadModal(false)} />}
    </div>
  );
};

export default Dashboard;
