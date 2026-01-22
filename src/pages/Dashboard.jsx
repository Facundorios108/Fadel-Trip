import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrips } from '../context/TripsContext';
import AddActivityModal from '../components/AddActivityModal';
import CreateTripModal from '../components/CreateTripModal';
import ImportMethodModal from '../components/ImportMethodModal';
import BottomNavigation from '../components/BottomNavigation';

const Dashboard = () => {
  const navigate = useNavigate();
  const { trips, activeTrip, setActiveTripById } = useTrips();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCreateTripModal, setShowCreateTripModal] = useState(false);
  const [showImportMethodModal, setShowImportMethodModal] = useState(false);
  const [newTripData, setNewTripData] = useState(null);

  const handleTripCreated = (tripData) => {
    setNewTripData(tripData);
    setShowCreateTripModal(false);
    setShowImportMethodModal(true);
  };

  const handleTripClick = (tripId) => {
    setActiveTripById(tripId);
    navigate('/timeline');
  };

  // If no trips, show empty state
  if (trips.length === 0) {
    navigate('/dashboard-empty');
    return null;
  }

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
        <button
          onClick={() => setShowCreateTripModal(true)}
          className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">add</span>
          New Trip
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-6 pt-2">
        {/* Active Trip Card */}
        {activeTrip && (
          <div className="mb-6">
            <h3 className="text-slate-900 dark:text-white text-lg font-header font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-green-500">radio_button_checked</span>
              Active Trip
            </h3>
            <div 
              onClick={() => handleTripClick(activeTrip.id)}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl cursor-pointer hover:scale-[1.02] transition-transform"
              style={{
                backgroundImage: `url(${activeTrip.destinations?.[0]?.image || activeTrip.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute top-4 left-4">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-3 py-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="text-white text-[10px] font-bold uppercase tracking-wider">Active</span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 text-white">
                <div className="flex flex-col gap-1">
                  <h2 className="text-2xl font-header font-bold leading-tight">
                    {activeTrip.destinations?.map(d => d.name).join(' → ') || activeTrip.destination}
                  </h2>
                  <div className="flex items-center gap-2 text-white/80">
                    <span className="material-symbols-outlined text-sm">calendar_month</span>
                    <span className="text-sm font-medium">
                      {activeTrip.startDate} {activeTrip.endDate && `- ${activeTrip.endDate}`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Trips */}
        {trips.length > 1 && (
          <div className="mb-6">
            <h3 className="text-slate-900 dark:text-white text-lg font-header font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">event_note</span>
              Your Trips
            </h3>
            <div className="space-y-3">
              {trips
                .filter(trip => trip.id !== activeTrip?.id)
                .map((trip) => (
                  <div
                    key={trip.id}
                    onClick={() => handleTripClick(trip.id)}
                    className="relative w-full h-32 rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:scale-[1.02] transition-transform"
                    style={{
                      backgroundImage: `url(${trip.destinations?.[0]?.image || trip.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h4 className="font-header font-bold text-lg leading-tight mb-1">
                        {trip.destinations?.map(d => d.name).join(' → ') || trip.destination}
                      </h4>
                      <div className="flex items-center gap-2 text-white/80 text-xs">
                        <span className="material-symbols-outlined text-sm">calendar_month</span>
                        <span>{trip.startDate} {trip.endDate && `- ${trip.endDate}`}</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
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

      {/* Modals */}
      {showAddModal && <AddActivityModal onClose={() => setShowAddModal(false)} />}
      {showCreateTripModal && (
        <CreateTripModal 
          onClose={() => setShowCreateTripModal(false)}
          onComplete={handleTripCreated}
        />
      )}
      {showImportMethodModal && (
        <ImportMethodModal
          onClose={() => setShowImportMethodModal(false)}
          tripData={newTripData}
        />
      )}
    </div>
  );
};

export default Dashboard;
