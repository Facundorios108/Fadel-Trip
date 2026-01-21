import { useNavigate } from 'react-router-dom';

const OnboardingScreen = () => {
  const navigate = useNavigate();
  
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark overflow-x-hidden topographic-pattern">
      <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md">
        <div onClick={() => navigate('/')} className="text-white flex size-12 shrink-0 items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">VoyageOS</h2>
      </div>

      <div className="flex w-full flex-row items-center justify-center gap-3 py-4">
        <div className="h-1.5 w-1.5 rounded-full bg-white/20"></div>
        <div className="h-1.5 w-6 rounded-full bg-primary"></div>
        <div className="h-1.5 w-1.5 rounded-full bg-white/20"></div>
      </div>

      <div className="px-6 pt-6 text-center">
        <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight pb-3">Bring your trip to life</h1>
        <p className="text-white/70 text-base font-normal leading-relaxed px-4">
          Select a source to start building your interactive timeline.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 p-6 pt-8">
        <div onClick={() => navigate('/processing')} className="glass-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex size-14 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-[32px]">picture_as_pdf</span>
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-white">Upload PDF</h3>
            <p className="text-sm text-white/50 leading-snug">Best for flight & hotel confirmations</p>
          </div>
          <div className="ml-auto text-white/20">
            <span className="material-symbols-outlined">chevron_right</span>
          </div>
        </div>

        <div onClick={() => navigate('/processing')} className="glass-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex size-14 items-center justify-center rounded-xl bg-green-500/20 text-green-400">
            <span className="material-symbols-outlined text-[32px]">table_chart</span>
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-white">Import from Excel</h3>
            <p className="text-sm text-white/50 leading-snug">For complex group itineraries</p>
          </div>
          <div className="ml-auto text-white/20">
            <span className="material-symbols-outlined">chevron_right</span>
          </div>
        </div>

        <div onClick={() => navigate('/processing')} className="glass-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex size-14 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400">
            <span className="material-symbols-outlined text-[32px]">content_paste</span>
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-white">Paste Notes</h3>
            <p className="text-sm text-white/50 leading-snug">Manual entry & quick ideas</p>
          </div>
          <div className="ml-auto text-white/20">
            <span className="material-symbols-outlined">chevron_right</span>
          </div>
        </div>
      </div>

      <div className="px-6 mt-4">
        <div className="w-full h-32 rounded-2xl bg-cover bg-center overflow-hidden flex items-end p-4 border border-white/5 shadow-2xl shadow-primary/10" style={{backgroundImage: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuB90iU34JluZyZ3LUDOcmJs4OFzl2GrfHM5kOz02jmcSEO7y9rqC5CIbgDcDgBaqNvV1__Krqx-dXlZcdY6P7e_krJn55g8SX9rpkvaGSDfjUODkjHpeciBYQrqswTyYebwyGg-UiWF_dcLDpAuNSI0knlrspHCYDblfMQJ1FMKc0f5DHnw8IKkFvh4E622OkGAeJ-abuMb_5rU0peyTVOCfFY6bAhtlGD3SDU7tI5HnOSOSsSuTFYGGXBeb0-vTEwifnr9DRxPT4E')"}}>
          <p className="text-xs font-medium text-white/60 tracking-wider uppercase">Voyage Intelligence Active</p>
        </div>
      </div>

      <div className="mt-auto pb-12 pt-8 px-6 text-center">
        <button onClick={() => navigate('/processing')} className="text-primary text-base font-semibold hover:opacity-80 transition-opacity">
          Skip for now, I'll add details later
        </button>
        <div className="h-1 w-32 bg-white/10 rounded-full mx-auto mt-8"></div>
      </div>
    </div>
  );
};

export default OnboardingScreen;
