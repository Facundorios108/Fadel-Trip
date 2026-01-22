import React, { createContext, useContext, useState, useEffect } from 'react';

const TripsContext = createContext();

export const useTrips = () => {
  const context = useContext(TripsContext);
  if (!context) {
    throw new Error('useTrips must be used within a TripsProvider');
  }
  return context;
};

export const TripsProvider = ({ children }) => {
  const [trips, setTrips] = useState([]);
  const [activeTrip, setActiveTrip] = useState(null);

  // Load trips from localStorage on mount
  useEffect(() => {
    const savedTrips = localStorage.getItem('voyageOS_trips');
    if (savedTrips) {
      const parsedTrips = JSON.parse(savedTrips);
      setTrips(parsedTrips);
      if (parsedTrips.length > 0) {
        setActiveTrip(parsedTrips[0].id);
      }
    }
  }, []);

  // Save trips to localStorage whenever they change
  useEffect(() => {
    if (trips.length > 0) {
      localStorage.setItem('voyageOS_trips', JSON.stringify(trips));
    }
  }, [trips]);

  const createTrip = (tripData) => {
    const newTrip = {
      id: `trip_${Date.now()}`,
      ...tripData,
      destinations: Array.isArray(tripData.destination) 
        ? tripData.destination 
        : [{ name: tripData.destination, image: tripData.image }],
      activities: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setTrips(prev => [newTrip, ...prev]);
    setActiveTrip(newTrip.id);
    return newTrip;
  };

  const updateTrip = (tripId, updates) => {
    setTrips(prev => prev.map(trip => 
      trip.id === tripId 
        ? { ...trip, ...updates, updatedAt: new Date().toISOString() }
        : trip
    ));
  };

  const deleteTrip = (tripId) => {
    setTrips(prev => prev.filter(trip => trip.id !== tripId));
    if (activeTrip === tripId) {
      const remaining = trips.filter(t => t.id !== tripId);
      setActiveTrip(remaining.length > 0 ? remaining[0].id : null);
    }
  };

  const addActivity = (tripId, activity) => {
    setTrips(prev => prev.map(trip => {
      if (trip.id === tripId) {
        return {
          ...trip,
          activities: [...trip.activities, { ...activity, id: `activity_${Date.now()}` }],
          updatedAt: new Date().toISOString()
        };
      }
      return trip;
    }));
  };

  const getActiveTrip = () => {
    return trips.find(trip => trip.id === activeTrip);
  };

  const setActiveTripById = (tripId) => {
    setActiveTrip(tripId);
  };

  const addDestinationToTrip = (tripId, destination) => {
    setTrips(prev => prev.map(trip => {
      if (trip.id === tripId) {
        const newDestinations = [...(trip.destinations || []), destination];
        return {
          ...trip,
          destinations: newDestinations,
          updatedAt: new Date().toISOString()
        };
      }
      return trip;
    }));
  };

  const value = {
    trips,
    activeTrip: getActiveTrip(),
    activeTripId: activeTrip,
    createTrip,
    updateTrip,
    deleteTrip,
    addActivity,
    setActiveTripById,
    addDestinationToTrip
  };

  return <TripsContext.Provider value={value}>{children}</TripsContext.Provider>;
};
