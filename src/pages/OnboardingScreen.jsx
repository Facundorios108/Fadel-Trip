import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';

const OnboardingScreen = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const handleFileSelect = (acceptedTypes) => {
    // Abrir el selector de archivos con tipos específicos
    if (fileInputRef.current) {
      fileInputRef.current.accept = acceptedTypes;
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log('File selected:', file.name, file.type);
      // Navegar a ProcessingScreen cuando se selecciona un archivo
      navigate('/processing', { state: { fileName: file.name } });
    }
  };

  const handleSkip = () => {
    // Cuando se skipea, va directo al Dashboard vacío
    navigate('/dashboard-empty');
  };
  
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark overflow-x-hidden topographic-pattern">
      {/* Input de archivo oculto */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />
      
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
        <div onClick={() => handleFileSelect('.pdf')} className="glass-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer active:scale-[0.98] transition-all">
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

        <div onClick={() => handleFileSelect('.xlsx,.xls,.csv')} className="glass-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer active:scale-[0.98] transition-all">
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

        <div onClick={() => handleFileSelect('.txt,.doc,.docx')} className="glass-card flex items-center gap-5 p-5 rounded-2xl cursor-pointer active:scale-[0.98] transition-all">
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

      <div className="mt-auto pb-12 pt-8 px-6 text-center">
        <button onClick={handleSkip} className="text-primary text-base font-semibold hover:opacity-80 transition-opacity">
          Skip for now, I'll add details later
        </button>
        <div className="h-1 w-32 bg-white/10 rounded-full mx-auto mt-8"></div>
      </div>
    </div>
  );
};

export default OnboardingScreen;
