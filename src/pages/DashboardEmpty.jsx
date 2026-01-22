import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrips } from '../context/TripsContext';
import AddActivityModal from '../components/AddActivityModal';
import CreateTripModal from '../components/CreateTripModal';
import ImportMethodModal from '../components/ImportMethodModal';
import BottomNavigation from '../components/BottomNavigation';

const DashboardEmpty = () => {
  const navigate = useNavigate();
  const { trips } = useTrips();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCreateTripModal, setShowCreateTripModal] = useState(false);
  const [showImportMethodModal, setShowImportMethodModal] = useState(false);
  const [currentTripData, setCurrentTripData] = useState(null);

  const handleTripCreated = (tripData) => {
    console.log('Trip created:', tripData);
    setCurrentTripData(tripData);
    setShowCreateTripModal(false);
    setShowImportMethodModal(true);
  };

  // If there are trips, redirect to Dashboard
  if (trips.length > 0) {
    navigate('/dashboard');
    return null;
  }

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
            Your next adventure is waiting to be organized. Let's start planning your trip.
          </p>
        </div>

        {/* EmptyState / Plan New Trip */}
        <div className="flex flex-col mb-8">
          <div className="flex flex-col items-center gap-8 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm px-6 py-16">
            <div className="bg-primary/10 p-5 rounded-full text-primary">
              <span className="material-symbols-outlined text-4xl">flight_takeoff</span>
            </div>
            <div className="flex max-w-[480px] flex-col items-center gap-3">
              <p className="text-slate-900 dark:text-white text-xl font-header font-bold leading-tight text-center">
                Plan Your Next Adventure
              </p>
              <p className="text-slate-700 dark:text-slate-400 text-sm font-normal leading-relaxed max-w-[280px] text-center">
                Select your destination and dates to start building your perfect itinerary.
              </p>
            </div>
            <button 
              onClick={() => setShowCreateTripModal(true)}
              className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-wide shadow-lg shadow-primary/30 transition-all hover:scale-105"
            >
              <span className="truncate">Create New Trip</span>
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

      {/* Create Trip Modal */}
      {showCreateTripModal && (
        <CreateTripModal 
          onClose={() => setShowCreateTripModal(false)}
          onComplete={handleTripCreated}
        />
      )}

      {/* Import Method Modal */}
      {showImportMethodModal && (
        <ImportMethodModal
          onClose={() => setShowImportMethodModal(false)}
          tripData={currentTripData}
        />
      )}
    </div>
  );
};

export default DashboardEmpty;
