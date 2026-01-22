import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TripsProvider } from './context/TripsContext';
import WelcomeScreen from './pages/WelcomeScreen';
import OnboardingScreen from './pages/OnboardingScreen';
import ProcessingScreen from './pages/ProcessingScreen';
import DashboardEmpty from './pages/DashboardEmpty';
import Dashboard from './pages/Dashboard';
import Timeline from './pages/Timeline';
import ActivityDetail from './pages/ActivityDetail';
import MapView from './pages/MapView';
import Wallet from './pages/Wallet';
import Profile from './pages/Profile';
import './index.css';

function App() {
  return (
    <TripsProvider>
      <BrowserRouter>
        <div className="max-w-[430px] mx-auto min-h-screen bg-background-dark shadow-2xl relative">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/onboarding" element={<OnboardingScreen />} />
            <Route path="/processing" element={<ProcessingScreen />} />
            <Route path="/dashboard-empty" element={<DashboardEmpty />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/activity-detail" element={<ActivityDetail />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TripsProvider>
  );
}

export default App;
