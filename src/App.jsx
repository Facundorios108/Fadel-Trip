import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomeScreen from './pages/WelcomeScreen';
import OnboardingScreen from './pages/OnboardingScreen';
import ProcessingScreen from './pages/ProcessingScreen';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="max-w-[430px] mx-auto min-h-screen bg-background-dark shadow-2xl relative">
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/processing" element={<ProcessingScreen />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
