import React, { useState } from 'react';
import { FALLBACK_IMAGES } from '../services/unsplashService';

export default function CreateTripModal({ onClose, onComplete }) {
  const [step, setStep] = useState(1); // 1: Destination, 2: Dates, 3: Additional Destinations
  const [destinations, setDestinations] = useState([]);
  const [currentDestination, setCurrentDestination] = useState('');
  const [currentCountry, setCurrentCountry] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [oneWayTrip, setOneWayTrip] = useState(false);

  const popularDestinations = [
    { city: 'Tokyo', country: 'Japan', emoji: '🇯🇵', key: 'tokyo' },
    { city: 'Paris', country: 'France', emoji: '🇫🇷', key: 'paris' },
    { city: 'New York', country: 'USA', emoji: '🇺🇸', key: 'new york' },
    { city: 'Dubai', country: 'UAE', emoji: '🇦🇪', key: 'dubai' },
    { city: 'Barcelona', country: 'Spain', emoji: '🇪🇸', key: 'barcelona' },
    { city: 'Bali', country: 'Indonesia', emoji: '🇮🇩', key: 'bali' },
    { city: 'London', country: 'UK', emoji: '🇬🇧', key: 'london' },
    { city: 'Rome', country: 'Italy', emoji: '🇮🇹', key: 'rome' }
  ];

  const handleDestinationSelect = (city, countryName, key) => {
    const newDest = {
      name: `${city}, ${countryName}`,
      city,
      country: countryName,
      image: FALLBACK_IMAGES[key] || FALLBACK_IMAGES.default
    };
    setDestinations([newDest]);
    setCurrentDestination(city);
    setCurrentCountry(countryName);
    setStep(2);
  };

  const addAnotherDestination = () => {
    if (currentDestination && currentCountry) {
      const searchKey = currentDestination.toLowerCase();
      const newDest = {
        name: `${currentDestination}, ${currentCountry}`,
        city: currentDestination,
        country: currentCountry,
        image: FALLBACK_IMAGES[searchKey] || FALLBACK_IMAGES.default
      };
      setDestinations([...destinations, newDest]);
      setCurrentDestination('');
      setCurrentCountry('');
    }
  };

  const removeDestination = (index) => {
    setDestinations(destinations.filter((_, i) => i !== index));
  };

  const handleComplete = () => {
    const tripData = {
      destination: destinations.length === 1 
        ? destinations[0].name 
        : destinations.map(d => d.name).join(' → '),
      destinations: destinations,
      startDate,
      endDate: oneWayTrip ? null : endDate,
      oneWay: oneWayTrip,
      image: destinations[0]?.image || FALLBACK_IMAGES.default,
      createdAt: new Date().toISOString()
    };
    onComplete(tripData);
  };

  const canProceedStep1 = destinations.length > 0;
  const canProceedStep2 = startDate && (oneWayTrip || endDate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 p-6 flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl">flight_takeoff</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Plan New Trip</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {step === 1 ? 'Choose your destination' : 'Set your travel dates'}
              </p>
            </div>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center gap-2 mt-4">
            <div className={`h-1 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
            <div className={`h-1 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Step 1: Destination */}
          {step === 1 && (
            <div className="p-6 space-y-6">
              {/* Already added destinations */}
              {destinations.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    Selected Destinations
                  </h3>
                  <div className="space-y-2">
                    {destinations.map((dest, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
                        <span className="material-symbols-outlined text-primary">location_on</span>
                        <span className="flex-1 font-semibold text-slate-900 dark:text-white">{dest.name}</span>
                        {destinations.length > 1 && (
                          <button
                            onClick={() => removeDestination(index)}
                            className="size-8 flex items-center justify-center rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                          >
                            <span className="material-symbols-outlined text-sm">close</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    className="w-full mt-3 py-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined">arrow_forward</span>
                    Continue with {destinations.length} destination{destinations.length > 1 ? 's' : ''}
                  </button>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {destinations.length > 0 ? 'Add Another Destination' : 'Where are you going?'}
                </label>
                <div className="relative mb-2">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                  <input
                    type="text"
                    value={currentDestination}
                    onChange={(e) => setCurrentDestination(e.target.value)}
                    placeholder="City"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                {currentDestination && (
                  <div className="mb-2">
                    <input
                      type="text"
                      value={currentCountry}
                      onChange={(e) => setCurrentCountry(e.target.value)}
                      placeholder="Country"
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>
                )}
                {currentDestination && currentCountry && (
                  <button
                    onClick={addAnotherDestination}
                    className="w-full py-2 rounded-xl bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined">add</span>
                    Add {currentDestination}
                  </button>
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">explore</span>
                  Popular Destinations
                </h3>
              <div className="grid grid-cols-2 gap-3">
                {popularDestinations.map((dest) => (
                  <button
                    key={dest.key}
                    onClick={() => handleDestinationSelect(dest.city, dest.country, dest.key)}
                    className="group p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-800/50 border-2 border-slate-200 dark:border-slate-700 hover:border-primary hover:shadow-lg transition-all"
                  >
                    <div className="text-3xl mb-2">{dest.emoji}</div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 dark:text-white text-sm">{dest.city}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{dest.country}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Dates */}
        {step === 2 && (
          <div className="p-6 space-y-6">
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-primary text-2xl">location_on</span>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 dark:text-white">
                    {destinations.map(d => d.city).join(' → ')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {destinations.length} destination{destinations.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Departure Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <input
                type="checkbox"
                id="oneWay"
                checked={oneWayTrip}
                onChange={(e) => setOneWayTrip(e.target.checked)}
                className="size-5 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <label htmlFor="oneWay" className="flex-1 cursor-pointer">
                <p className="font-semibold text-slate-900 dark:text-white text-sm">One-way trip</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">No return date needed</p>
              </label>
              <span className="material-symbols-outlined text-slate-400">flight</span>
            </div>

            {!oneWayTrip && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Return Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>
            )}

            {startDate && !oneWayTrip && endDate && (
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400">check_circle</span>
                  <p className="text-sm font-semibold text-green-900 dark:text-green-100">
                    {Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))} days trip
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-6 flex gap-3 flex-shrink-0">
          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={step === 1 && canProceedStep1 ? () => setStep(2) : step === 2 ? handleComplete : null}
            disabled={step === 1 ? !canProceedStep1 : !canProceedStep2}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
          >
            {step === 1 ? 'Next' : 'Create Trip'}
          </button>
        </div>
      </div>
    </div>
  );
}
