import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProcessingScreen = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      // Después del procesamiento, redirige al Dashboard con datos
      navigate('/dashboard');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-background-dark font-display text-white overflow-hidden h-screen flex flex-col relative">
      <div className="fixed inset-0 pointer-events-none topo-bg z-0 opacity-20"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] z-0"></div>
      
      <header className="relative z-10 flex items-center bg-transparent p-4 pb-2 justify-between">
        <div className="w-10"></div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">VoyageOS</h2>
        <div className="w-10"></div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
          <div className="relative w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-pulse"></div>
            
            <div className="absolute flex flex-col items-center gap-4 transition-all duration-1000">
              <div className="w-20 h-28 bg-white/5 backdrop-blur-md border border-white/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                <span className="material-symbols-outlined text-4xl text-primary/60">description</span>
                <div className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full animate-ping"></div>
                <div className="absolute bottom-4 left-0 w-1.5 h-1.5 bg-primary/80 rounded-full particle -translate-x-6"></div>
                <div className="absolute top-1/2 -right-2 w-2.5 h-2.5 bg-primary/40 rounded-full particle translate-x-8 blur-sm"></div>
              </div>
            </div>

            <div className="absolute inset-0 z-0">
              <div className="absolute top-1/4 left-1/2 w-1 h-1 bg-primary rounded-full animate-bounce"></div>
              <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-primary/60 rounded-full"></div>
              <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/40 rounded-full"></div>
            </div>

            <div className="absolute bottom-0 right-0 w-32 h-24 bg-white/10 backdrop-blur-xl border border-primary/40 rounded-xl p-3 glow-effect flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px] text-white">flight_takeoff</span>
                </div>
                <div className="h-2 w-12 bg-white/30 rounded"></div>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded"></div>
              <div className="h-1.5 w-2/3 bg-white/10 rounded"></div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center space-y-2">
          <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight">Magic in Progress...</h1>
          <p className="text-white/60 text-base font-normal leading-normal px-8">Analyzing your Tokyo flight details...</p>
        </div>
      </main>

      <footer className="relative z-10 flex flex-col items-center pb-12 gap-8">
        <div className="flex w-full flex-row items-center justify-center gap-3">
          <div className="h-1.5 w-1.5 rounded-full bg-white/20"></div>
          <div className="h-1.5 w-1.5 rounded-full bg-white/20"></div>
          <div className="h-1.5 w-6 rounded-full bg-primary"></div>
        </div>
        <button onClick={() => navigate('/onboarding')} className="px-8 py-2 text-white/40 hover:text-white transition-colors text-sm font-medium">
          Cancel
        </button>
      </footer>
    </div>
  );
};

export default ProcessingScreen;
