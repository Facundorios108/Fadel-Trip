import { Link, useNavigate } from 'react-router-dom';

const WelcomeScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[430px] mx-auto shadow-2xl topographic-pattern bg-background-dark">
      <div className="flex items-center bg-transparent p-6 justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5">
            <span className="material-symbols-outlined text-white text-[20px]">explore</span>
          </div>
          <span className="text-white font-extrabold tracking-tight text-xl uppercase">VoyageOS</span>
        </div>
        <Link to="/onboarding" className="text-white/40 text-sm font-medium">Skip</Link>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 relative">
        <div className="relative w-full aspect-square flex items-center justify-center">
          <div className="absolute w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
          
          <div className="relative z-10 bg-background-dark/80 border border-white/10 rounded-3xl p-6 glow-effect w-64 h-80 flex flex-col gap-4 backdrop-blur-md">
            <div className="flex items-center gap-3 border-b border-white/5 pb-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
              </div>
              <div className="flex-1">
                <div className="h-2 w-24 bg-white/20 rounded-full mb-2"></div>
                <div className="h-2 w-16 bg-white/10 rounded-full"></div>
              </div>
            </div>
            <div className="space-y-4 pt-2">
              <div className="flex gap-3">
                <div className="w-1 h-12 bg-primary rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-full bg-primary/30 rounded"></div>
                  <div className="h-2 w-2/3 bg-white/10 rounded"></div>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-12 bg-white/10 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-full bg-white/10 rounded"></div>
                  <div className="h-2 w-2/3 bg-white/5 rounded"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Documents */}
          <div className="absolute -top-4 -left-2 animate-float-1 bg-white rounded-lg shadow-xl p-3 w-20 h-24 flex flex-col justify-between border-t-4 border-red-500">
            <span className="material-symbols-outlined text-red-500 text-lg">picture_as_pdf</span>
            <div className="space-y-1">
              <div className="h-1 w-full bg-slate-200 rounded"></div>
              <div className="h-1 w-2/3 bg-slate-200 rounded"></div>
            </div>
          </div>
          <div className="absolute top-12 -right-4 animate-float-2 bg-white rounded-lg shadow-xl p-3 w-24 h-28 flex flex-col justify-between border-t-4 border-green-500">
            <span className="material-symbols-outlined text-green-500 text-lg">table_chart</span>
            <div className="space-y-1">
              <div className="h-1 w-full bg-slate-200 rounded"></div>
              <div className="h-1 w-full bg-slate-200 rounded"></div>
              <div className="h-1 w-1/2 bg-slate-200 rounded"></div>
            </div>
          </div>
          <div className="absolute -bottom-8 right-12 animate-float-3 bg-white rounded-lg shadow-xl p-3 w-20 h-24 flex flex-col justify-between border-t-4 border-amber-500">
            <span className="material-symbols-outlined text-amber-500 text-lg">description</span>
            <div className="space-y-1">
              <div className="h-1 w-full bg-slate-200 rounded"></div>
              <div className="h-1 w-3/4 bg-slate-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 text-center">
        <h1 className="text-white tracking-tight text-[32px] font-extrabold leading-[1.1] pb-4">
          Your Documents,<br/>Now Interactive
        </h1>
        <p className="text-white/60 text-lg font-normal leading-relaxed px-4">
          Import your flight PDFs, hotel confirmations, or notes to build your perfect trip.
        </p>
      </div>

      <div className="px-6 pb-12 flex flex-col gap-8">
        <div className="flex justify-center gap-2">
          <div className="w-6 h-2 rounded-full bg-primary"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
        </div>
        <button 
          onClick={() => navigate('/onboarding')}
          className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 w-full bg-gradient-to-r from-sky-400 to-primary text-white text-lg font-bold shadow-lg shadow-primary/30 active:scale-[0.98] transition-all"
        >
          <span className="truncate">Get Started</span>
        </button>
      </div>
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full"></div>
    </div>
  );
};

export default WelcomeScreen;
