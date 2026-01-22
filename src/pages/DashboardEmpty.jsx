import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddActivityModal from '../components/AddActivityModal';
import BottomNavigation from '../components/BottomNavigation';

const DashboardEmpty = () => {
  const navigate = useNavigate();
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full flex-col topographic-bg overflow-x-hidden pb-32">
      {/* TopAppBar */}
      <div className="flex items-center bg-transparent p-6 justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl text-white">
            <span className="material-symbols-outlined text-2xl">explore</span>
          </div>
          <h1 className="text-background-dark dark:text-white text-2xl font-header font-bold leading-tight tracking-tight">
            VoyageOS
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-6 justify-center">
        <div className="mb-8">
          <h2 className="text-slate-900 dark:text-white text-3xl font-header font-bold mb-2">
            Welcome Explorer
          </h2>
          <p className="text-slate-700 dark:text-slate-400 text-base">
            Your next adventure is waiting to be organized. Let's start building your timeline.
          </p>
        </div>

        {/* EmptyState / Universal Importer */}
        <div className="flex flex-col mb-8">
          <div className="flex flex-col items-center gap-8 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm px-6 py-16">
            <div className="bg-primary/10 p-5 rounded-full text-primary">
              <span className="material-symbols-outlined text-4xl">upload_file</span>
            </div>
            <div className="flex max-w-[480px] flex-col items-center gap-3">
              <p className="text-slate-900 dark:text-white text-xl font-header font-bold leading-tight text-center">
                Universal Importer
              </p>
              <p className="text-slate-700 dark:text-slate-400 text-sm font-normal leading-relaxed max-w-[280px] text-center">
                Drop Flight PDF, Hotel Excel, or Paste Notes here to auto-generate your trip.
              </p>
            </div>
            <button 
              onClick={() => navigate('/onboarding')}
              className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-wide shadow-lg shadow-primary/30 transition-all hover:scale-105"
            >
              <span className="truncate">Upload File</span>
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
    </div>
  );
};

export default DashboardEmpty;
