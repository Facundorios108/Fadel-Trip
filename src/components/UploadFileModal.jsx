import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UploadFileModal({ onClose }) {
  const navigate = useNavigate();
  const pdfInputRef = useRef(null);
  const excelInputRef = useRef(null);
  const notesInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log('File selected:', file.name);
      // Redirect to processing screen
      navigate('/processing');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md mx-4 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="relative p-6 pb-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-2xl">cloud_upload</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Import Travel Documents</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Add to your existing itinerary</p>
            </div>
          </div>
        </div>

        {/* Upload Options */}
        <div className="px-6 pb-6 space-y-3">
          {/* PDF Upload */}
          <input
            ref={pdfInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => pdfInputRef.current?.click()}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 border-2 border-red-100 dark:border-red-900/30 hover:border-red-300 dark:hover:border-red-700/50 transition-all group"
          >
            <div className="size-12 rounded-xl bg-red-500/10 dark:bg-red-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-2xl">picture_as_pdf</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-slate-900 dark:text-white">PDF Document</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Flight confirmations, hotel bookings</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">arrow_forward</span>
          </button>

          {/* Excel Upload */}
          <input
            ref={excelInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => excelInputRef.current?.click()}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-2 border-green-100 dark:border-green-900/30 hover:border-green-300 dark:hover:border-green-700/50 transition-all group"
          >
            <div className="size-12 rounded-xl bg-green-500/10 dark:bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-2xl">table_chart</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-slate-900 dark:text-white">Excel Spreadsheet</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Budget sheets, itinerary plans</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">arrow_forward</span>
          </button>

          {/* Notes Upload */}
          <input
            ref={notesInputRef}
            type="file"
            accept=".txt,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => notesInputRef.current?.click()}
            className="w-full flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-sky-50 dark:from-blue-950/20 dark:to-sky-950/20 border-2 border-blue-100 dark:border-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700/50 transition-all group"
          >
            <div className="size-12 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-2xl">description</span>
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-bold text-slate-900 dark:text-white">Text Notes</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Travel notes, todo lists</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">arrow_forward</span>
          </button>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">info</span>
              <div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">AI will analyze your documents</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Activities will be automatically added to your timeline</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
